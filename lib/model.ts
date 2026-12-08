// Pre Radar Stage: the ranking model for the token launch radar.
//
// The model reads only the frozen DefiLlama snapshot (14 Nov 2026) and
// scores every protocol with one function. It invents no yield, no
// airdrop date and no token promise: the implied value is a model,
// not a price and not a promise of a token.

export interface SnapshotProtocol {
  slug: string;
  name: string;
  category: string | null;
  chains: string[];
  tvl_usd: number;
  change_7d: number | null;
  mcap_usd: number | null;
  listed_at: string | null;
  gecko_id: string | null;
  symbol: string | null;
}

export interface Snapshot {
  as_of: string;
  source: string;
  floor_usd: number;
  protocols: SnapshotProtocol[];
  watchlist: string[];
}

export interface BoardRow {
  rank: number;
  slug: string;
  name: string;
  category: string | null;
  chains: string[];
  chain_count: number;
  tvl_usd: number;
  change_7d: number | null;
  listed_at: string | null;
  age_days: number;
  implied_value_usd: number;
  score: number;
  growth_factor: number;
  maturity_factor: number;
  spread_factor: number;
  implied_low_usd: number;
  implied_high_usd: number;
  rank_low: number;
  rank_high: number;
  is_watchlist: boolean;
  risk: string[];
  farm_steps: string[];
  // Peer odds, from the snapshot only: among protocols in this row's
  // category, how many already have a token. This is an observed rate
  // among peers, not a prediction that this protocol will launch one.
  peer_token_rate: number | null;
  peer_token_has: number;
  peer_token_n: number;
  // Farm time, in hours. Steps 3 and 4 repeat weekly for the hold
  // period, so the total counts their weekly repetition; the other
  // steps are one-off. This is time spent, not money earned.
  farm_step_hours: number[];
  farm_hours: number;
  // Implied value divided by farm hours: a model ratio for comparing
  // how much implied value each hour of farm work is attached to.
  // It is not a return, a wage or a yield.
  implied_per_farm_hour_usd: number;
  // Implied value weighted by the observed peer token rate of the
  // row's category: what the implied value would be worth if the
  // category's past token rate applied to it. It is a weighted
  // model number, not a forecast that this protocol will launch.
  expected_usd: number;
  // Farm cost, all ESTIMATES, not snapshot data. Gas per on-chain
  // action is an assumed round figure, not a measured gas price:
  // $2 if Ethereum is one of the protocol's chains, $0.50
  // otherwise (L2 / other chains). On-chain actions are the main
  // action once, the weekly repeat once per week of the hold
  // period, and one claim attempt. The deposit is the plan's
  // capital for this TVL ($50 / $150 / $250); it is capital put
  // in, not a fee. The estimated outlay is deposit + estimated
  // gas. Cost per hour is estimated gas divided by farm hours.
  // Net per hour is implied value per farm hour minus estimated
  // cost per hour: a model ratio, NOT a real return.
  farm_gas_per_action_usd: number;
  farm_onchain_actions: number;
  farm_gas_estimate_usd: number;
  farm_deposit_usd: number;
  farm_estimated_outlay_usd: number;
  farm_step_costs_usd: number[];
  farm_cost_per_hour_usd: number;
  farm_net_per_hour_usd: number;
}

export interface TokenOddsDirection {
  train_half: string;
  test_half: string;
  test_protocols: number;
  test_with_token: number;
  // AUC and Brier for this direction, computed as a PROXY only.
  auc: number | null;
  brier: number | null;
  // The training half's overall token rate, used for a test
  // protocol whose category never appears in the training half.
  fallback_rate: number;
}

export interface TokenOddsValidation {
  method: string;
  directions: TokenOddsDirection[];
  mean_auc: number | null;
  mean_brier: number | null;
}

export interface HeldOutHalf {
  half: string;
  protocols: number;
  watchlist: number;
  top40_watchlist_found: number;
  spearman_full_vs_half: number | null;
}

export interface FactorTest {
  factor: string;
  // Spearman correlation between the full board ranking and the
  // ranking with this one factor set to 1 (no effect).
  spearman_full_vs_without: number | null;
  // How many of the full board's top 10 stay in the top 10 when
  // this factor is switched off.
  top10_overlap: number;
}

export interface HeldOut {
  method: string;
  halves: HeldOutHalf[];
  // A second, independent split: older half vs newer half by the
  // median age of the snapshot's protocols. Same test as the first
  // split, so every term is checked twice, on two different cuts.
  second_method: string;
  second_halves: HeldOutHalf[];
  // Leave-one-factor-out: each factor switched off in turn, so the
  // ranking's dependence on every single term is measured, not
  // just the ranking as a whole.
  factor_tests: FactorTest[];
  // Token-odds check, computed as a PROXY, not from launch
  // outcomes: peer token rates from one half score the other
  // half against current token status in the snapshot. See
  // token_odds below for the numbers and the plain-words method.
  token_odds: TokenOddsValidation;
  // Plain-words label for the proxy above. It is NOT a test of
  // future launches, because the snapshot has no launch outcomes.
  auc_brier_note: string;
}

export interface IntegrityItem {
  reason: string;
  count: number;
}

export interface Integrity {
  total_protocols: number;
  board_rows: number;
  not_on_board: IntegrityItem[];
  // Board rows that carry a bridge or staking category label. They
  // are on the board because they have no token and pass the
  // rankable rule; the label is shown on their row, not hidden.
  board_bridge_or_staking_rows: number;
}

export interface Board {
  meta: {
    name: string;
    as_of: string;
    source: string;
    floor_usd: number;
    watchlist_count: number;
    rows: number;
    formula: string;
    held_out: HeldOut;
    integrity: Integrity;
  };
  rows: BoardRow[];
}

export const BOARD_ROWS = 200;
export const WATCHLIST_ROWS = 40;
export const FLOOR_USD = 50000000;
export const UNKNOWN_AGE_DAYS = 365;
export const MAX_AGE_DAYS = 730;
export const CAPITAL_LOW_USD = 50;
export const CAPITAL_HIGH_USD = 250;
// Farm gas assumptions (ESTIMATES, not measured data): $2 per
// on-chain action when Ethereum is one of the protocol's chains,
// $0.50 per on-chain action otherwise (L2 / other chains). These
// are round assumed figures, stated here and on the dashboard,
// so no reader mistakes them for measured gas prices.
export const GAS_ETHEREUM_USD = 2;
export const GAS_OTHER_USD = 0.5;

const VERSION_TAIL = /\s(V\d+(\.\d+)?|v\d+(\.\d+)?|\d+\.\d+)$/;
const EXCHANGE_PREFIXES = [
  'Binance',
  'Coinbase',
  'Bybit',
  'Kraken',
  'Bitget',
  'OKX',
  'Bitfinex',
  'Gemini',
];

function clamp(value: number, low: number, high: number): number {
  if (value < low) return low;
  if (value > high) return high;
  return value;
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

function round4(value: number): number {
  return Math.round(value * 10000) / 10000;
}

// Whether a snapshot protocol already has a token, by the
// snapshot's own fields: a CoinGecko id or a symbol. This is
// current token status in the snapshot, not a launch outcome.
export function hasToken(p: SnapshotProtocol): boolean {
  return p.gecko_id !== null || p.symbol !== null;
}

// Days between the protocol's first tracked day and the snapshot date.
// A protocol with no listed date is treated as one year old, so it is
// neither punished as brand new nor rewarded as seasoned.
export function ageDays(listedAt: string | null, asOf: string): number {
  if (listedAt === null) return UNKNOWN_AGE_DAYS;
  const start = Date.parse(listedAt + 'T00:00:00Z');
  const end = Date.parse(asOf + 'T00:00:00Z');
  if (Number.isNaN(start) || Number.isNaN(end)) return UNKNOWN_AGE_DAYS;
  const days = Math.floor((end - start) / 86400000);
  return days < 0 ? 0 : days;
}

// The three factors behind one protocol's implied value, kept apart so
// the dashboard can show each one's contribution on the detail panel.
export interface Factors {
  growth_factor: number;
  maturity_factor: number;
  spread_factor: number;
}

export function factorsOf(
  change7d: number | null,
  age: number,
  chainCount: number,
): Factors {
  const change = change7d === null ? 0 : change7d;
  const clamped = clamp(change, -40, 80);
  const growth_factor = round2(1 + (clamped / 100) * 0.4);
  const maturity_factor = round2(
    0.5 + (Math.min(age, MAX_AGE_DAYS) / MAX_AGE_DAYS) * 0.5,
  );
  const extra = Math.min(Math.max(chainCount - 1, 0), 4);
  const spread_factor = round2(1 + 0.02 * extra);
  return { growth_factor, maturity_factor, spread_factor };
}

// One function scores every row, with no exception for any name.
// implied = TVL x 0.20 x growth x maturity x spread, rounded to dollars,
// at least $1. Seven days are noisy, so the weekly change is clamped:
// a good week cannot inflate the value and a bad week cannot destroy it.
export function impliedUsd(
  tvlUsd: number,
  change7d: number | null,
  age: number,
  chainCount: number,
): number {
  const f = factorsOf(change7d, age, chainCount);
  const value =
    tvlUsd * 0.2 * f.growth_factor * f.maturity_factor * f.spread_factor;
  const rounded = Math.round(value);
  return rounded < 1 ? 1 : rounded;
}

// Plain-language risk notes, drawn only from the snapshot's own fields.
export function riskNotes(row: {
  change_7d: number | null;
  age_days: number;
  chain_count: number;
  tvl_usd: number;
}): string[] {
  const notes: string[] = [];
  if (row.change_7d !== null && row.change_7d <= -15) {
    notes.push(
      `TVL fell ${row.change_7d}% in 7 days, so the recent trend is sharply down.`,
    );
  }
  if (row.change_7d !== null && row.change_7d >= 10) {
    notes.push(
      `TVL rose ${row.change_7d}% in 7 days, so the recent trend is unusually hot.`,
    );
  }
  if (row.age_days < 90) {
    notes.push(
      `Tracked for under 90 days, so there is little history to judge it by.`,
    );
  }
  if (row.chain_count === 1) {
    notes.push(
      `On a single chain, so it depends on that one chain working well.`,
    );
  }
  if (row.tvl_usd < 10000000) {
    notes.push(
      `TVL under $10 million, so a few large users can move it a lot.`,
    );
  }
  if (notes.length === 0) {
    notes.push(`No sharp warning in the snapshot: steady trend, seasoned, spread out.`);
  }
  return notes;
}

// The main on-chain action for a category, in plain words.
function mainAction(category: string | null, chains: string[]): string {
  const chainList = chains.slice(0, 3).join(', ');
  switch (category) {
    case 'Lending':
      return `Supply assets to its lending market on ${chainList} and keep the position small enough to survive a price swing.`;
    case 'Dexs':
      return `Provide liquidity to its largest pool on ${chainList} and keep the range wide enough to stay in range for weeks.`;
    case 'Yield':
      return `Deposit into its main yield vault on ${chainList} and record the entry price and date in your log.`;
    case 'RWA':
      return `Use its real-world-asset product on ${chainList} with a small test amount first, then add only after the test clears.`;
    case 'Risk Curators':
      return `Deposit into a curated vault on ${chainList} and read the curator's strategy note before adding more.`;
    case 'Restaking':
      return `Restake through its restaking flow on ${chainList} and keep enough unstaked to cover gas for later steps.`;
    case 'Bridge':
    case 'Canonical Bridge':
      return `Bridge a small amount through it on ${chainList} and confirm it arrives before bridging anything larger.`;
    case 'Liquid Staking':
    case 'Liquid Restaking':
      return `Stake a small amount through it on ${chainList} and check the receipt token's value before adding more.`;
    default:
      return `Use its main product on ${chainList} with a small test amount first, then add only after the test clears.`;
  }
}

// Six generic farming steps for one protocol. Cost and time are stated
// separately in each step. Capital is $50 to $250 by TVL: bigger
// protocols get the larger end, smaller ones the smaller end.
export function farmSteps(
  row: {
    name: string;
    category: string | null;
    chains: string[];
    tvl_usd: number;
    age_days: number;
  },
): string[] {
  const capital =
    row.tvl_usd >= 500000000
      ? CAPITAL_HIGH_USD
      : row.tvl_usd >= 100000000
        ? 150
        : CAPITAL_LOW_USD;
  const holdDays = row.age_days >= 365 ? 60 : 30;
  const chainList = row.chains.slice(0, 3).join(', ');
  return [
    `Set up a fresh wallet for this protocol only. Cost: gas only, a few dollars. Time: 30 minutes.`,
    `${mainAction(row.category, row.chains)} Cost: about $${capital} of capital plus gas. Time: 1 hour.`,
    `Repeat the main action once a week on ${chainList} and keep the position open. Cost: gas each week. Time: 30 minutes a week.`,
    `Hold the position for ${holdDays} days and check it weekly in your own log. Cost: gas only. Time: 10 minutes a week.`,
    `Check the protocol's own rewards page for any points or activity record. Cost: nothing. Time: 15 minutes.`,
    `Claim only from links published by the protocol itself, and never pay to claim. Cost: gas only if a claim exists. Time: 30 minutes.`,
  ];
}

// Hours per farm step, one step at a time, matching the step text:
// 30 minutes to set up a wallet, 1 hour for the main action, 30
// minutes a week to repeat it, 10 minutes a week to check it,
// 15 minutes to check rewards, 30 minutes to claim. Steps 3 and 4
// are the weekly ones; the rest happen once.
export const FARM_STEP_HOURS: number[] = [0.5, 1, 0.5, 0.17, 0.25, 0.5];

// Total farm hours for a protocol: the one-off steps plus the weekly
// steps repeated for the hold period (30 days for protocols under a
// year old, 60 days otherwise). Rounded to two decimals.
export function farmHours(age: number): number {
  const holdDays = age >= 365 ? 60 : 30;
  const weeks = holdDays / 7;
  const oneOff = FARM_STEP_HOURS[0]! + FARM_STEP_HOURS[1]! + FARM_STEP_HOURS[4]! + FARM_STEP_HOURS[5]!;
  const weekly = (FARM_STEP_HOURS[2]! + FARM_STEP_HOURS[3]!) * weeks;
  return round2(oneOff + weekly);
}

// Hold period in days, matching farmHours: 60 days for protocols a
// year old or more, 30 days otherwise.
export function holdDays(age: number): number {
  return age >= 365 ? 60 : 30;
}

// The plan's deposit capital for a TVL, matching farmSteps:
// $250 at $500m TVL or more, $150 at $100m or more, $50 below that.
export function depositUsd(tvlUsd: number): number {
  if (tvlUsd >= 500000000) return CAPITAL_HIGH_USD;
  if (tvlUsd >= 100000000) return 150;
  return CAPITAL_LOW_USD;
}

// Assumed gas per on-chain action (ESTIMATE, not measured data):
// $2 when Ethereum is one of the protocol's chains, $0.50
// otherwise (L2 / other chains).
export function gasPerActionUsd(chains: string[]): number {
  return chains.includes('Ethereum') ? GAS_ETHEREUM_USD : GAS_OTHER_USD;
}

// On-chain actions in the 6-step plan: the main action once, the
// weekly repeat once per week of the hold period (a part-week
// counts as one more weekly action), and one claim attempt.
// Wallet setup, weekly checks and checking the rewards page are
// off-chain, so they add no on-chain action.
export function onchainActions(age: number): number {
  return 2 + Math.ceil(holdDays(age) / 7);
}

// Costed farm verdict for one protocol. Every dollar here is an
// ESTIMATE built from the stated gas assumption plus the deposit
// capital: estimated gas = on-chain actions x assumed gas per
// action; estimated outlay = deposit + estimated gas (the deposit
// is capital put in, not a fee). Cost per hour is estimated gas
// divided by farm hours; net per hour is implied value per farm
// hour minus estimated cost per hour, a model ratio, NOT a real
// return. Per-step costs are totals over the hold period: the
// weekly repeat step costs assumed gas once per week, the main
// step costs assumed gas plus the deposit, the claim step costs
// assumed gas once, and the other steps cost nothing.
export function farmCost(
  age: number,
  chains: string[],
  tvlUsd: number,
  hours: number,
  impliedPerFarmHourUsd: number,
): {
  gas_per_action_usd: number;
  onchain_actions: number;
  gas_estimate_usd: number;
  deposit_usd: number;
  estimated_outlay_usd: number;
  step_costs_usd: number[];
  cost_per_hour_usd: number;
  net_per_hour_usd: number;
} {
  const gas = gasPerActionUsd(chains);
  const actions = onchainActions(age);
  const gasEstimate = round2(actions * gas);
  const deposit = depositUsd(tvlUsd);
  const weeklyRepeats = Math.ceil(holdDays(age) / 7);
  const stepCosts = [
    0,
    round2(gas + deposit),
    round2(gas * weeklyRepeats),
    0,
    0,
    gas,
  ];
  const costPerHour = hours > 0 ? round2(gasEstimate / hours) : 0;
  return {
    gas_per_action_usd: gas,
    onchain_actions: actions,
    gas_estimate_usd: gasEstimate,
    deposit_usd: deposit,
    estimated_outlay_usd: round2(deposit + gasEstimate),
    step_costs_usd: stepCosts,
    cost_per_hour_usd: costPerHour,
    net_per_hour_usd: round2(impliedPerFarmHourUsd - costPerHour),
  };
}

// Peer token rate for one category: among all snapshot protocols in
// that category, how many already have a token. A small peer group
// makes the rate noisy, so the group size is always shown with it.
export function peerTokenRate(
  snapshot: Snapshot,
  category: string | null,
): { rate: number | null; has: number; n: number } {
  if (category === null) return { rate: null, has: 0, n: 0 };
  const peers = snapshot.protocols.filter((p) => p.category === category);
  const has = peers.filter(
    (p) => p.gecko_id !== null || p.symbol !== null,
  ).length;
  if (peers.length === 0) return { rate: null, has: 0, n: 0 };
  return { rate: round2(has / peers.length), has, n: peers.length };
}

// Which half of the held-out split a slug belongs to: the sum of its
// slug's bytes, even or odd. The split uses nothing but the slug, so
// it is stable and cannot be tuned to flatter the ranking.
export function slugHalf(slug: string): number {
  let sum = 0;
  for (let i = 0; i < slug.length; i++) sum += slug.charCodeAt(i);
  return sum % 2;
}

// Spearman rank correlation between two rankings of the same slugs.
// Ranks are 1-based; equal values share the average of their ranks.
// Returns null when fewer than 3 slugs are shared.
export function spearman(
  rankA: Map<string, number>,
  rankB: Map<string, number>,
): number | null {
  const shared = [...rankA.keys()].filter((slug) => rankB.has(slug));
  const n = shared.length;
  if (n < 3) return null;
  const mean = (n + 1) / 2;
  let num = 0;
  let denA = 0;
  let denB = 0;
  for (const slug of shared) {
    const da = rankA.get(slug)! - mean;
    const db = rankB.get(slug)! - mean;
    num += da * db;
    denA += da * da;
    denB += db * db;
  }
  if (denA === 0 || denB === 0) return null;
  return round2(num / Math.sqrt(denA * denB));
}

// AUC and Brier for scored pairs (predicted probability, label
// 1/0). AUC is the Mann-Whitney share: among every pair of one
// labelled-1 and one labelled-0 protocol, how often the labelled-1
// one scores higher, counting ties as half. Brier is the mean
// squared error between the predicted probability and the label.
// Both are rounded to 4 decimals. Returns null AUC when a side
// has no protocols at all.
export function aucBrier(
  pairs: { prob: number; label: number }[],
): { auc: number | null; brier: number | null } {
  if (pairs.length === 0) return { auc: null, brier: null };
  const pos = pairs.filter((p) => p.label === 1);
  const neg = pairs.filter((p) => p.label === 0);
  if (pos.length === 0 || neg.length === 0) {
    return {
      auc: null,
      brier: round4(
        pairs.reduce((sum, p) => sum + (p.prob - p.label) ** 2, 0) /
          pairs.length,
      ),
    };
  }
  let wins = 0;
  for (const a of pos) {
    for (const b of neg) {
      if (a.prob > b.prob) wins += 1;
      else if (a.prob === b.prob) wins += 0.5;
    }
  }
  return {
    auc: round4(wins / (pos.length * neg.length)),
    brier: round4(
      pairs.reduce((sum, p) => sum + (p.prob - p.label) ** 2, 0) /
        pairs.length,
    ),
  };
}

// Token-odds validation, computed as a PROXY, not from launch
// outcomes. Split the snapshot into two halves by slug (even/odd
// byte sum). For each direction, compute each category's peer
// token rate on the training half only (share of protocols in
// that category that already have a token), use that rate as the
// predicted probability for protocols in the other half (the
// training half's overall token rate where a category never
// appears in the training half), and score it against current
// token status in the snapshot (has token = 1, pre-token = 0).
// This tests whether peer token rates predict which protocols
// already have a token in this snapshot. It is NOT a test of
// future launches, because the snapshot has no launch outcomes.
export function tokenOddsValidation(snapshot: Snapshot): TokenOddsValidation {
  const directions: TokenOddsDirection[] = [];
  for (const trainHalf of [0, 1]) {
    const train = snapshot.protocols.filter(
      (p) => slugHalf(p.slug) === trainHalf,
    );
    const test = snapshot.protocols.filter(
      (p) => slugHalf(p.slug) !== trainHalf,
    );
    const byCategory = new Map<string, { has: number; n: number }>();
    let trainHas = 0;
    for (const p of train) {
      const cat = p.category ?? '';
      const entry = byCategory.get(cat) ?? { has: 0, n: 0 };
      entry.n += 1;
      if (hasToken(p)) {
        entry.has += 1;
        trainHas += 1;
      }
      byCategory.set(cat, entry);
    }
    const fallback =
      train.length > 0 ? round4(trainHas / train.length) : 0;
    const rates = new Map<string, number>();
    for (const [cat, entry] of byCategory) {
      rates.set(cat, entry.n > 0 ? entry.has / entry.n : fallback);
    }
    const pairs = test.map((p) => ({
      prob: rates.get(p.category ?? '') ?? fallback,
      label: hasToken(p) ? 1 : 0,
    }));
    const scores = aucBrier(pairs);
    directions.push({
      train_half: trainHalf === 0 ? 'even slugs' : 'odd slugs',
      test_half: trainHalf === 0 ? 'odd slugs' : 'even slugs',
      test_protocols: test.length,
      test_with_token: test.filter((p) => hasToken(p)).length,
      auc: scores.auc,
      brier: scores.brier,
      fallback_rate: fallback,
    });
  }
  const aucs = directions
    .map((d) => d.auc)
    .filter((v): v is number => v !== null);
  const briers = directions
    .map((d) => d.brier)
    .filter((v): v is number => v !== null);
  return {
    method:
      'Split the protocols into two halves by slug (even/odd byte sum). For each direction, compute each category\u2019s peer token rate on the training half only (share of protocols in that category that already have a token), use that rate as the predicted probability for protocols in the other half (the training half\u2019s overall token rate where a category never appears in the training half), and score it against current token status in the snapshot (has token = 1, pre-token = 0). This tests whether peer token rates predict which protocols already have a token in this snapshot. It is NOT a test of future launches, because the snapshot has no launch outcomes.',
    directions,
    mean_auc:
      aucs.length > 0
        ? round4(aucs.reduce((a, b) => a + b, 0) / aucs.length)
        : null,
    mean_brier:
      briers.length > 0
        ? round4(briers.reduce((a, b) => a + b, 0) / briers.length)
        : null,
  };
}

// Held-out validation, in plain words: split the snapshot into two
// halves by slug, rank the rankable protocols in each half on their
// own, and check whether the watchlist protocols in each half still
// land near the top. The ranking formula is identical in both halves;
// nothing is refitted, so this tests stability, not a new fit.
// For each half it reports how many of that half's watchlist
// protocols appear in the half's top 40, and the Spearman correlation
// between the half's ranking and the full board's ranking for those
// watchlist protocols.
export function heldOutValidation(
  snapshot: Snapshot,
  fullRank: Map<string, number>,
): HeldOut {
  const halves: HeldOutHalf[] = [];
  for (const half of [0, 1]) {
    const inHalf = snapshot.protocols.filter(
      (p) => slugHalf(p.slug) === half,
    );
    const rankable = inHalf.filter((p) => isRankable(p));
    const scored = rankable.map((p) => {
      const age = ageDays(p.listed_at, snapshot.as_of);
      return {
        slug: p.slug,
        implied: impliedUsd(p.tvl_usd, p.change_7d, age, p.chains.length),
        tvl: p.tvl_usd,
      };
    });
    scored.sort((a, b) => b.implied - a.implied || b.tvl - a.tvl);
    const halfRank = new Map<string, number>();
    scored.forEach((entry, index) => halfRank.set(entry.slug, index + 1));
    const halfWatch = inHalf.filter((p) =>
      snapshot.watchlist.includes(p.slug),
    );
    const top40 = new Set(scored.slice(0, 40).map((entry) => entry.slug));
    const found = halfWatch.filter((p) => top40.has(p.slug)).length;
    const fullRanks = new Map<string, number>();
    for (const p of halfWatch) {
      const rank = fullRank.get(p.slug);
      if (rank !== undefined) fullRanks.set(p.slug, rank);
    }
    halves.push({
      half: half === 0 ? 'even slugs' : 'odd slugs',
      protocols: inHalf.length,
      watchlist: halfWatch.length,
      top40_watchlist_found: found,
      spearman_full_vs_half: spearman(fullRanks, halfRank),
    });
  }
  // Second split, by age: older half vs newer half, cut at the
  // median age of all snapshot protocols. The same top-40 test as
  // the first split, on a cut that has nothing to do with slugs.
  const ages = snapshot.protocols
    .map((p) => ageDays(p.listed_at, snapshot.as_of))
    .sort((a, b) => a - b);
  const medianAge = ages[Math.floor(ages.length / 2)] ?? UNKNOWN_AGE_DAYS;
  const secondHalves: HeldOutHalf[] = [];
  for (const older of [true, false]) {
    const inHalf = snapshot.protocols.filter((p) => {
      const age = ageDays(p.listed_at, snapshot.as_of);
      return older ? age >= medianAge : age < medianAge;
    });
    const rankable = inHalf.filter((p) => isRankable(p));
    const scored = rankable.map((p) => {
      const age = ageDays(p.listed_at, snapshot.as_of);
      return {
        slug: p.slug,
        implied: impliedUsd(p.tvl_usd, p.change_7d, age, p.chains.length),
        tvl: p.tvl_usd,
      };
    });
    scored.sort((a, b) => b.implied - a.implied || b.tvl - a.tvl);
    const halfRank = new Map<string, number>();
    scored.forEach((entry, index) => halfRank.set(entry.slug, index + 1));
    const halfWatch = inHalf.filter((p) =>
      snapshot.watchlist.includes(p.slug),
    );
    const top40 = new Set(scored.slice(0, 40).map((entry) => entry.slug));
    const found = halfWatch.filter((p) => top40.has(p.slug)).length;
    const fullRanks = new Map<string, number>();
    for (const p of halfWatch) {
      const rank = fullRank.get(p.slug);
      if (rank !== undefined) fullRanks.set(p.slug, rank);
    }
    secondHalves.push({
      half: older
        ? `older half (age ${medianAge} days or more)`
        : `newer half (age under ${medianAge} days)`,
      protocols: inHalf.length,
      watchlist: halfWatch.length,
      top40_watchlist_found: found,
      spearman_full_vs_half: spearman(fullRanks, halfRank),
    });
  }
  // Leave-one-factor-out: switch each factor off in turn and re-rank
  // the board's own rows. A factor that matters moves the ranking;
  // a factor that does not matter leaves it alone. Both facts are
  // reported, so no term is kept on faith.
  const factorTests: FactorTest[] = [];
  const boardSlugs = [...fullRank.keys()];
  const fullTop10 = new Set(
    boardSlugs.filter((slug) => (fullRank.get(slug) ?? 999) <= 10),
  );
  for (const factor of ['growth', 'maturity', 'spread'] as const) {
    const rescored = boardSlugs
      .map((slug) => {
        const p = snapshot.protocols.find((q) => q.slug === slug);
        if (p === undefined) return null;
        const age = ageDays(p.listed_at, snapshot.as_of);
        const f = factorsOf(p.change_7d, age, p.chains.length);
        if (factor === 'growth') f.growth_factor = 1;
        if (factor === 'maturity') f.maturity_factor = 1;
        if (factor === 'spread') f.spread_factor = 1;
        const value =
          p.tvl_usd * 0.2 * f.growth_factor * f.maturity_factor * f.spread_factor;
        return { slug, implied: Math.max(1, Math.round(value)), tvl: p.tvl_usd };
      })
      .filter((entry): entry is { slug: string; implied: number; tvl: number } => entry !== null);
    rescored.sort((a, b) => b.implied - a.implied || b.tvl - a.tvl);
    const newRank = new Map<string, number>();
    rescored.forEach((entry, index) => newRank.set(entry.slug, index + 1));
    const overlap = rescored
      .slice(0, 10)
      .filter((entry) => fullTop10.has(entry.slug)).length;
    factorTests.push({
      factor,
      spearman_full_vs_without: spearman(fullRank, newRank),
      top10_overlap: overlap,
    });
  }
  return {
    method:
      'Split the 758 protocols into two halves by slug (even/odd byte sum). Rank the rankable protocols in each half with the same formula, take each half top 40, and count how many of that half watchlist protocols are in it. Also the Spearman correlation between the half ranking and the full board ranking for those watchlist protocols.',
    halves,
    second_method:
      'Second split, by age: older half vs newer half, cut at the median age of the snapshot protocols. Same top-40 test as the first split, on a cut unrelated to slugs.',
    second_halves: secondHalves,
    factor_tests: factorTests,
    token_odds: tokenOddsValidation(snapshot),
    auc_brier_note:
      'This tests whether peer token rates predict which protocols already have a token in this snapshot. It is NOT a test of future launches, because the snapshot has no launch outcomes.',
  };
}

const BRIDGE_OR_STAKING_CATEGORIES = [
  'Bridge',
  'Canonical Bridge',
  'Liquid Staking',
  'Liquid Restaking',
  'Restaked BTC',
];

// The integrity strip: every one of the 758 snapshot protocols is
// accounted for. The board holds 200; the rest are counted by the
// first reason they are not on it, in this order: already has a
// token, centralised exchange, versioned name, wrapped or staked
// word, exchange prefix, bridge or staking category, or rankable
// but below the board cut. The counts add up to 758 with the board.
export function integrityStrip(
  snapshot: Snapshot,
  boardSlugs: Set<string>,
): Integrity {
  const counts = new Map<string, number>();
  const bump = (reason: string): void => {
    counts.set(reason, (counts.get(reason) ?? 0) + 1);
  };
  for (const p of snapshot.protocols) {
    if (boardSlugs.has(p.slug)) continue;
    if (p.gecko_id !== null || p.symbol !== null) {
      bump('Already has a token');
      continue;
    }
    if (p.category === 'CEX') {
      bump('Centralised exchange');
      continue;
    }
    if (VERSION_TAIL.test(p.name)) {
      bump('Versioned name (V2, v2 or 2.0)');
      continue;
    }
    const words = p.name.toLowerCase().match(/[a-z]+/g) ?? [];
    if (
      words.includes('wrapped') ||
      words.includes('staked') ||
      words.includes('staking')
    ) {
      bump('Wrapped, staked or staking in the name');
      continue;
    }
    let exchange = false;
    for (const prefix of EXCHANGE_PREFIXES) {
      if (p.name.startsWith(prefix)) exchange = true;
    }
    if (exchange) {
      bump('Begins with an exchange name');
      continue;
    }
    if (
      p.category !== null &&
      BRIDGE_OR_STAKING_CATEGORIES.includes(p.category)
    ) {
      bump('Bridge or staking category');
      continue;
    }
    bump('Pre-token but below the board cut');
  }
  const notOnBoard: IntegrityItem[] = [...counts.entries()]
    .map(([reason, count]) => ({ reason, count }))
    .sort((a, b) => b.count - a.count);
  const boardBridge = snapshot.protocols.filter(
    (p) =>
      boardSlugs.has(p.slug) &&
      p.category !== null &&
      BRIDGE_OR_STAKING_CATEGORIES.includes(p.category),
  ).length;
  return {
    total_protocols: snapshot.protocols.length,
    board_rows: boardSlugs.size,
    not_on_board: notOnBoard,
    board_bridge_or_staking_rows: boardBridge,
  };
}

// A protocol is rankable when it has no token at all: no CoinGecko id
// and no symbol. Centralised exchanges, versioned names (V2, v2, 2.0),
// names with a whole word wrapped, staked or staking, and names that
// begin with an exchange's name are all left out.
export function isRankable(p: SnapshotProtocol): boolean {
  if (p.gecko_id !== null || p.symbol !== null) return false;
  if (p.category === 'CEX') return false;
  if (VERSION_TAIL.test(p.name)) return false;
  const words = p.name.toLowerCase().match(/[a-z]+/g) ?? [];
  if (
    words.includes('wrapped') ||
    words.includes('staked') ||
    words.includes('staking')
  ) {
    return false;
  }
  for (const prefix of EXCHANGE_PREFIXES) {
    if (p.name.startsWith(prefix)) return false;
  }
  return true;
}

// Build the board: every watchlist protocol first, then the best
// rankable protocols below the floor, until the board holds 200 rows.
// Rows are sorted by implied value, highest first, ranks 1 to 200.
export function buildBoard(snapshot: Snapshot): Board {
  const bySlug = new Map<string, SnapshotProtocol>();
  for (const p of snapshot.protocols) bySlug.set(p.slug, p);
  const watchlist: SnapshotProtocol[] = [];
  for (const slug of snapshot.watchlist) {
    const p = bySlug.get(slug);
    if (p !== undefined) watchlist.push(p);
  }
  const watchSlugs = new Set(watchlist.map((p) => p.slug));
  const early = snapshot.protocols.filter(
    (p) =>
      !watchSlugs.has(p.slug) &&
      p.tvl_usd < snapshot.floor_usd &&
      isRankable(p),
  );
  const chosen: { p: SnapshotProtocol; watch: boolean }[] = [
    ...watchlist.map((p) => ({ p, watch: true })),
    ...early.map((p) => ({ p, watch: false })),
  ];
  const scored = chosen.map(({ p, watch }) => {
    const age = ageDays(p.listed_at, snapshot.as_of);
    const implied = impliedUsd(p.tvl_usd, p.change_7d, age, p.chains.length);
    return { p, watch, age, implied };
  });
  scored.sort((a, b) => b.implied - a.implied || b.p.tvl_usd - a.p.tvl_usd);
  const top = scored.slice(0, BOARD_ROWS);
  const maxImplied = top.length > 0 ? top[0]!.implied : 1;
  const fullRank = new Map<string, number>();
  top.forEach((entry, index) => fullRank.set(entry.p.slug, index + 1));
  const heldOut = heldOutValidation(snapshot, fullRank);
  const boardSlugs = new Set(top.map((entry) => entry.p.slug));
  const integrity = integrityStrip(snapshot, boardSlugs);
  const rows: BoardRow[] = top.map((entry, index) => {
    const { p, watch, age, implied } = entry;
    const f = factorsOf(p.change_7d, age, p.chains.length);
    const low = Math.max(1, Math.round(implied * 0.85));
    const high = Math.round(implied * 1.15);
    const rankLow =
      1 + top.filter((other) => other.implied > high).length;
    const rankHigh =
      1 + top.filter((other) => other.implied > low).length;
    const peers = peerTokenRate(snapshot, p.category);
    const hours = farmHours(age);
    const impliedPerHour = Math.max(1, Math.round(implied / hours));
    const cost = farmCost(age, p.chains, p.tvl_usd, hours, impliedPerHour);
    const base = {
      change_7d: p.change_7d,
      age_days: age,
      chain_count: p.chains.length,
      tvl_usd: p.tvl_usd,
    };
    const row: BoardRow = {
      rank: index + 1,
      slug: p.slug,
      name: p.name,
      category: p.category,
      chains: p.chains,
      chain_count: p.chains.length,
      tvl_usd: p.tvl_usd,
      change_7d: p.change_7d,
      listed_at: p.listed_at,
      age_days: age,
      implied_value_usd: implied,
      score: round2((implied / maxImplied) * 100),
      growth_factor: f.growth_factor,
      maturity_factor: f.maturity_factor,
      spread_factor: f.spread_factor,
      implied_low_usd: low,
      implied_high_usd: high,
      rank_low: rankLow,
      rank_high: rankHigh,
      is_watchlist: watch,
      risk: riskNotes(base),
      farm_steps: farmSteps({
        name: p.name,
        category: p.category,
        chains: p.chains,
        tvl_usd: p.tvl_usd,
        age_days: age,
      }),
      peer_token_rate: peers.rate,
      peer_token_has: peers.has,
      peer_token_n: peers.n,
      farm_step_hours: [...FARM_STEP_HOURS],
      farm_hours: hours,
      implied_per_farm_hour_usd: impliedPerHour,
      farm_gas_per_action_usd: cost.gas_per_action_usd,
      farm_onchain_actions: cost.onchain_actions,
      farm_gas_estimate_usd: cost.gas_estimate_usd,
      farm_deposit_usd: cost.deposit_usd,
      farm_estimated_outlay_usd: cost.estimated_outlay_usd,
      farm_step_costs_usd: [...cost.step_costs_usd],
      farm_cost_per_hour_usd: cost.cost_per_hour_usd,
      farm_net_per_hour_usd: cost.net_per_hour_usd,
      expected_usd:
        peers.rate === null
          ? implied
          : Math.max(1, Math.round(implied * peers.rate)),
    };
    return row;
  });
  return {
    meta: {
      name: 'Pre Radar Stage',
      as_of: snapshot.as_of,
      source: snapshot.source,
      floor_usd: snapshot.floor_usd,
      watchlist_count: watchlist.length,
      rows: rows.length,
      formula:
        'implied = round(TVL x 0.20 x growth x maturity x spread); growth from 7d change clamped -40 to +80, maturity from age capped at 730 days, spread from extra chains capped at 4.',
      held_out: heldOut,
      integrity,
    },
    rows,
  };
}

