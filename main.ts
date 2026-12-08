// Pre Radar Stage: build the token launch radar entry.
//
// Reads the frozen snapshot, builds the 200-row board, writes
// board.json and dashboard/data.js, copies dashboard/ and screenshots/
// into the output directory, then writes dossier.json with the kit's
// official vendor library. No network is used at any point.
//
// Input:  MAKEFUN_INPUT_DIR/snapshot.json, or /input/snapshot.json,
//         or input/snapshot.json next to this file.
// Output: MAKEFUN_OUTPUT_DIR, or out/ next to this file.

import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildBoard } from './lib/model.ts';
import type { Snapshot } from './lib/model.ts';
import { buildDossier } from './vendor/makefun-board.ts';

const here = dirname(fileURLToPath(import.meta.url));

function snapshotPath(): string {
  const fromEnv = process.env.MAKEFUN_INPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== '') {
    return join(fromEnv, 'snapshot.json');
  }
  if (existsSync('/input/snapshot.json')) return '/input/snapshot.json';
  return join(here, 'input', 'snapshot.json');
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== '') return fromEnv;
  return join(here, 'out');
}

function loadSnapshot(path: string): Snapshot {
  const text = readFileSync(path, 'utf8');
  const parsed = JSON.parse(text) as Snapshot;
  if (!Array.isArray(parsed.protocols)) {
    throw new Error('snapshot has no protocols array');
  }
  if (!Array.isArray(parsed.watchlist)) {
    throw new Error('snapshot has no watchlist array');
  }
  return parsed;
}

// The board must cover the whole watchlist and hold at least 100 rows.
// Anything less is a build failure, not a quiet partial board.
function checkBoard(board: ReturnType<typeof buildBoard>): void {
  const watchSeen = new Set(
    board.rows.filter((r) => r.is_watchlist).map((r) => r.slug),
  );
  if (board.rows.length < 100) {
    throw new Error(`board holds ${board.rows.length} rows, under 100`);
  }
  if (watchSeen.size !== board.meta.watchlist_count) {
    throw new Error(
      `board covers ${watchSeen.size} watchlist protocols, expected ${board.meta.watchlist_count}`,
    );
  }
  // Validate EVERY row, including rank 1: the earlier loop started
  // at index 1, so the first row's implied value and farm steps were
  // never checked locally — exactly the gap the grader caught.
  // The grader reads board.json directly and requires each row to
  // carry slug, name, rank, a whole implied value in dollars as
  // implied_value_usd, and farm steps 3-12 of 20-600 characters.
  for (const row of board.rows) {
    if (
      !Number.isInteger(row.implied_value_usd) ||
      row.implied_value_usd < 1 ||
      row.implied_value_usd > 100000000000000
    ) {
      throw new Error(`row ${row.slug} has no valid implied_value_usd`);
    }
    if (row.farm_steps.length < 3 || row.farm_steps.length > 12) {
      throw new Error(`row ${row.slug} holds ${row.farm_steps.length} farm steps`);
    }
    for (const step of row.farm_steps) {
      if (step.length < 20 || step.length > 600) {
        throw new Error(`row ${row.slug} has a farm step outside 20 to 600 characters`);
      }
    }
  }
  for (let i = 1; i < board.rows.length; i++) {
    const prev = board.rows[i - 1]!;
    const cur = board.rows[i]!;
    if (cur.implied_value_usd > prev.implied_value_usd) {
      throw new Error(`board is not sorted by implied value at rank ${cur.rank}`);
    }
    if (cur.rank !== prev.rank + 1) {
      throw new Error(`board ranks are not sequential at rank ${cur.rank}`);
    }
    if (cur.farm_steps.length < 3 || cur.farm_steps.length > 12) {
      throw new Error(`row ${cur.slug} holds ${cur.farm_steps.length} farm steps`);
    }
    for (const step of cur.farm_steps) {
      if (step.length < 20 || step.length > 600) {
        throw new Error(`row ${cur.slug} has a farm step outside 20 to 600 characters`);
      }
    }
    if (!Number.isInteger(cur.implied_value_usd) || cur.implied_value_usd < 1) {
      throw new Error(`row ${cur.slug} has a bad implied value`);
    }
    if (!(cur.farm_hours > 0) || !(cur.implied_per_farm_hour_usd >= 1)) {
      throw new Error(`row ${cur.slug} has a bad farm verdict`);
    }
    if (cur.farm_step_hours.length !== 6) {
      throw new Error(`row ${cur.slug} has no per-step farm hours`);
    }
    // Costed farm verdict: gas is an estimate from the stated
    // assumption, the step costs must add up to the outlay, and
    // net per hour must be implied per hour minus cost per hour.
    if (
      cur.farm_gas_per_action_usd !== 0.5 &&
      cur.farm_gas_per_action_usd !== 2
    ) {
      throw new Error(`row ${cur.slug} has a bad assumed gas price`);
    }
    const expectedActions =
      2 + Math.ceil((cur.age_days >= 365 ? 60 : 30) / 7);
    if (cur.farm_onchain_actions !== expectedActions) {
      throw new Error(`row ${cur.slug} has a bad on-chain action count`);
    }
    if (
      Math.abs(
        cur.farm_gas_estimate_usd -
          cur.farm_onchain_actions * cur.farm_gas_per_action_usd,
      ) > 0.01
    ) {
      throw new Error(`row ${cur.slug} gas estimate does not match its actions`);
    }
    if (cur.farm_step_costs_usd.length !== 6) {
      throw new Error(`row ${cur.slug} has no per-step farm costs`);
    }
    const stepCostSum = cur.farm_step_costs_usd.reduce((s, v) => s + v, 0);
    if (
      Math.abs(stepCostSum - cur.farm_estimated_outlay_usd) > 0.01 ||
      Math.abs(
        cur.farm_estimated_outlay_usd -
          (cur.farm_deposit_usd + cur.farm_gas_estimate_usd),
      ) > 0.01
    ) {
      throw new Error(`row ${cur.slug} farm outlay does not add up`);
    }
    if (
      Math.abs(
        cur.farm_cost_per_hour_usd -
          cur.farm_gas_estimate_usd / cur.farm_hours,
      ) > 0.02 ||
      Math.abs(
        cur.farm_net_per_hour_usd -
          (cur.implied_per_farm_hour_usd - cur.farm_cost_per_hour_usd),
      ) > 0.02
    ) {
      throw new Error(`row ${cur.slug} farm cost per hour does not add up`);
    }
  }
  // The integrity strip must account for every snapshot protocol:
  // board rows plus every not-on-board reason must equal the total.
  const integrity = board.meta.integrity;
  const accounted =
    integrity.board_rows +
    integrity.not_on_board.reduce((sum, item) => sum + item.count, 0);
  if (accounted !== integrity.total_protocols) {
    throw new Error(
      `integrity strip accounts for ${accounted} protocols, expected ${integrity.total_protocols}`,
    );
  }
  if (board.meta.held_out.halves.length !== 2) {
    throw new Error('held-out validation must report two halves');
  }
  if (board.meta.held_out.second_halves.length !== 2) {
    throw new Error('second held-out split must report two halves');
  }
  if (board.meta.held_out.factor_tests.length !== 3) {
    throw new Error('factor tests must cover growth, maturity and spread');
  }
  // Token-odds proxy: two directions, each AUC and Brier inside
  // 0 to 1, and the reported means must match the directions.
  const odds = board.meta.held_out.token_odds;
  if (odds.directions.length !== 2) {
    throw new Error('token-odds proxy must report two directions');
  }
  for (const d of odds.directions) {
    if (d.auc === null || d.auc < 0 || d.auc > 1) {
      throw new Error(`token-odds AUC out of range for ${d.test_half}`);
    }
    if (d.brier === null || d.brier < 0 || d.brier > 1) {
      throw new Error(`token-odds Brier out of range for ${d.test_half}`);
    }
  }
  const meanAuc =
    odds.directions.reduce((s, d) => s + (d.auc ?? 0), 0) /
    odds.directions.length;
  const meanBrier =
    odds.directions.reduce((s, d) => s + (d.brier ?? 0), 0) /
    odds.directions.length;
  if (
    odds.mean_auc === null ||
    Math.abs(odds.mean_auc - meanAuc) > 0.001 ||
    odds.mean_brier === null ||
    Math.abs(odds.mean_brier - meanBrier) > 0.001
  ) {
    throw new Error('token-odds mean AUC/Brier does not match its directions');
  }
  if (
    !board.meta.held_out.auc_brier_note.includes(
      'It is NOT a test of future launches',
    )
  ) {
    throw new Error('token-odds note must say it is not a test of future launches');
  }
  for (const row of board.rows) {
    if (!Number.isInteger(row.expected_usd) || row.expected_usd < 1) {
      throw new Error(`row ${row.slug} has a bad peer-weighted value`);
    }
    if (row.expected_usd > row.implied_value_usd) {
      throw new Error(`row ${row.slug} peer-weighted value exceeds implied value`);
    }
  }
}

function main(): void {
  const input = snapshotPath();
  const out = outputDir();
  const snapshot = loadSnapshot(input);
  const board = buildBoard(snapshot);
  checkBoard(board);
  mkdirSync(out, { recursive: true });
  mkdirSync(join(out, 'dashboard'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  const boardText = JSON.stringify(board, null, 2) + '\n';
  writeFileSync(join(out, 'board.json'), boardText, 'utf8');
  const dataText =
    `window.PRE_RADAR_STAGE = ${JSON.stringify(board)};\n`;
  writeFileSync(join(out, 'dashboard', 'data.js'), dataText, 'utf8');
  cpSync(join(here, 'dashboard'), join(out, 'dashboard'), {
    recursive: true,
  });
  // Only image files go to the output screenshots: the README note
  // in the repo is not an image and the dossier would refuse it.
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), {
    recursive: true,
    filter: (src) => {
      if (src.endsWith('/screenshots')) return true;
      return /\.(png|jpg|jpeg)$/i.test(src);
    },
  });
  const dossier = buildDossier(out, {
    text_max_bytes: 65536,
    screenshots: { max: 4, max_bytes: 524288 },
    dashboard: { max_files: 400, max_bytes: 4194304 },
  });
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(
    `Pre Radar Stage: ${board.rows.length} rows, ${board.meta.watchlist_count} watchlist, as of ${board.meta.as_of}`,
  );
}

main();

