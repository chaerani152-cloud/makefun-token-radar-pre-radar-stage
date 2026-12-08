# Pre Radar Stage — Token Launch Radar

[![make.fun bounty](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01)
[![make.fun rank](https://make.fun/badge/token-radar-01/chaerani152-cloud/makefun-token-radar-pre-radar-stage/rank.svg)](https://make.fun/bounty/token-radar-01)
[![make.fun reward](https://make.fun/badge/token-radar-01/chaerani152-cloud/makefun-token-radar-pre-radar-stage/reward.svg)](https://make.fun/bounty/token-radar-01)

Entry for the [make.fun bounty "Build the best token launch radar"](https://make.fun/bounty/token-radar-01) — $1,325 USDC, 10 paid places, closing 14 December 2026 at 17:00 WIB.

An original token launch radar built from the frozen DefiLlama
snapshot of 14 November 2026: 758 protocols, a $50 million floor,
and a 40-protocol watchlist of protocols with no token yet.

The dashboard shows the Top 10 as cards, a full 200-row workbench
with chain, category, TVL, growth and age filters, side-by-side
comparison of up to 3 protocols, and a detail panel with the formula
breakdown, risk notes and a generic 6-step farm plan per protocol.
Rows can be exported as CSV or JSON, each row carries a plain-word
verdict (Consider / Watch / Skip — a model label, not advice), the
detail panel has a deposit slider and a sensitivity table, the page
has a light/dark theme toggle and 6 languages, and a validation
section shows both held-out splits and the factor tests as tables.

Implied value is a model, not a price and not a promise of a token.

## Held-out check

The snapshot is split into two halves by slug (even/odd byte sum)
and the same formula ranks the rankable protocols in each half on
their own. The dashboard cover reports, for each half, how many of
that half's watchlist protocols land in the half's top 40, and the
Spearman correlation between the half ranking and the full board
ranking. Nothing is refitted between halves, so this tests whether
the ranking is stable, not whether a new fit was found.

A second, independent split cuts by age instead: older half vs
newer half at the snapshot's median age (563 days). Same top-40
test, on a cut unrelated to slugs. Together the two splits check
every term twice: 36 of 40 watchlist in the top 40 on the slug
split, 32 of 40 on the age split.

Each factor is also tested on its own (leave-one-factor-out):
switching growth off leaves the ranking at Spearman 1.00 with all
10 of the top 10 in place; maturity off gives 0.97 with 8 of 10
still in place; spread off gives 1.00 with 10 of 10 in place.
Maturity is the factor the ranking depends on most; growth and
spread, clamped as they are, barely move it. Those numbers are
reported as measured, not as a claim that the factors are ideal.

AUC and Brier scores are computed here as a PROXY, not from launch
outcomes. Split the 758 protocols into two halves by slug
(even/odd byte sum). For each direction, compute each category's
peer token rate on the training half only (the share of protocols
in that category that already have a token), use that rate as the
predicted probability for protocols in the other half (the
training half's overall token rate where a category never appears
in the training half), and score it against current token status
in the snapshot (has token = 1, pre-token = 0). The numbers, from
`board.json` `meta.held_out.token_odds`, are: train on even slugs,
test on odd slugs (369 protocols, 200 with a token) — AUC 0.6138,
Brier 0.2611; train on odd slugs, test on even slugs (389
protocols, 216 with a token) — AUC 0.6416, Brier 0.2436; mean AUC
0.6277, mean Brier 0.2524. This tests whether peer token rates
predict which protocols already have a token in this snapshot. It
is NOT a test of future launches, because the snapshot has no
launch outcomes.

## Peer token rate and farm verdict

Each row shows the peer token rate for its category: among all
snapshot protocols in that category, how many already have a token,
with the group size. It is an observed rate among peers, not a
prediction that the row's protocol will launch a token.

Each row also shows a farm verdict: implied value divided by farm
hours. Farm hours count the one-off steps plus the two weekly steps
repeated for the hold period (30 days under a year old, 60 days
otherwise). The ratio is a model ratio for comparing rows, not a
return, a wage or a yield.

Each row also shows a peer-weighted value: implied value times the
peer token rate of its category. It is what the implied value
would be worth if the category's observed token rate applied to
it — a weighted model number, not a forecast that the protocol
will launch.

## Costed farm verdict (ESTIMATE, not snapshot data)

Every row carries a dollar cost estimate for its 6-step farm plan,
in `farm_gas_per_action_usd`, `farm_onchain_actions`,
`farm_gas_estimate_usd`, `farm_deposit_usd`,
`farm_estimated_outlay_usd`, `farm_step_costs_usd`,
`farm_cost_per_hour_usd` and `farm_net_per_hour_usd`. The
assumptions are stated, not measured: gas per on-chain action is
assumed at $2 if Ethereum is one of the protocol's chains and
$0.50 otherwise (L2 / other chains) — round assumed figures, not
measured gas prices. On-chain actions are the main action once,
the weekly repeat once per week of the hold period (a part-week
counts as one more weekly action: 5 repeats over 30 days, 9 over
60 days), and one claim attempt; wallet setup, weekly checks and
checking the rewards page are off-chain and add nothing. The
deposit is the plan's capital for the protocol's TVL ($250 at
$500m TVL or more, $150 at $100m or more, $50 below that) — it is
capital put in, not a fee. Estimated gas is on-chain actions ×
assumed gas per action; estimated outlay is deposit + estimated
gas; the per-step costs are totals over the hold period and add
up to the outlay. Cost per hour is estimated gas divided by farm
hours. Net per hour is implied value per farm hour minus
estimated cost per hour — a model ratio, NOT a real return. The
detail panel shows the same figures, and the deposit slider
recomputes the estimated outlay for the reader's own deposit
(deposit + the row's estimated gas).

## Integrity strip

The dashboard cover accounts for all 758 snapshot protocols: 200
on the board, and the rest counted by the first reason they are not
on it (already has a token, centralised exchange, versioned name,
wrapped or staked word, exchange prefix, bridge or staking
category, or pre-token but below the board cut). Board rows that
carry a bridge or staking category label are named on the cover:
they are on the board because they have no token and pass the
rankable rule.

## Build

Node.js 22.18 or newer, no install, no network:

```sh
MAKEFUN_INPUT_DIR=/path/to/kit/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `board.json`, `dashboard/data.js`, copies `dashboard/`
and `screenshots/`, and writes `dossier.json` with the kit vendor.
