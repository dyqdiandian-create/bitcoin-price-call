[![make.fun bounty](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![bitcoin-price-call rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/dyqdiandian-create/bitcoin-price-call/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![bitcoin-price-call reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/dyqdiandian-create/bitcoin-price-call/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

An entry in [Bitcoin Price Call: One Number, One Case](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78) on make.fun.

# Bitcoin Price Call

**The call: $49,850 BTC/USD at 21:00 WIB (14:00 UTC), 5 December 2026.**

The program in `main.ts` (Node 22, standard library only) writes exactly
one forecast text (275 characters, within the 280-character limit) to
`/output/entry.txt`:

> $49,850 BTC/USD at 21:00 WIB (14:00 UTC), 5 Dec 2026. BTC fell from $59,696 (1 Dec) to ~$51,246 (4 Dec), -10% in a day, breaking the $52,884 realized price; after nine straight days of ETF outflows, momentum points lower. A reclaim of $52,884 before the hour voids this call.

## How the program builds it

The text is not stored as one opaque string. `main.ts` keeps the market
evidence in an `anchors` table (the 1 Dec close, the 4 Dec spot, the
$52,884 realized price, the nine days of ETF outflows), then assembles the
forecast from four segments — the call, the evidence, the path, and the
risk clause — so every number in the sentence traces back to the anchor it
cites. The invalidation level is a named constant (the realized price
itself), the assembled text is checked against the 280-character limit and
for the presence of the target price, and the program prints its path
arithmetic to stderr: from ~$51,246, reaching $49,850 is one more leg of
about −2.7% through the round $50,000 level.

## Why this number

- **Trend:** BTC closed at $59,696 on 1 Dec (Finnhub/Binance) and slid to
  about $51,246 by 07:01 UTC on 4 Dec — roughly −14% in three days,
  including a −10.1% day.
- **A level that matters:** the slide broke the $52,884 realized price
  (the market's average on-chain cost basis, reported 3 Dec), turning that
  level into resistance rather than support.
- **Flows:** spot ETF outflows ran for nine straight days into 1 Dec
  (FXStreet), after November closed down 23.1% — sellers, not dip buyers,
  are setting the pace.
- **The path to $49,850:** from ~$51,246, one more leg down of about
  −2.7% through the round $50,000 level fits the current daily momentum;
  the call names its own invalidation — a reclaim of $52,884 before the
  target hour voids it.

This is a competition forecast written for the bounty, not financial
advice.

## Run it

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Sources (checked 4 December 2026)

- Finnhub BTC/USDT (Binance): $51,245.94 at 2026-12-04 07:01 UTC;
  daily closes $59,696.32 (1 Dec), $58,934.83 (2 Dec), $51,956.01 (3 Dec).
- The Economic Times (3 Dec): BTC fell below its $52,884 realized price.
- FXStreet (1 Dec): Bitcoin bounced near $61,000 after November closed
  down 23.1% at $59,530; spot ETF outflows hit a ninth straight day.
