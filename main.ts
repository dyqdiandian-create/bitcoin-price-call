// Bitcoin Price Call: One Number, One Case — make.fun entry (Node 22, stdlib only).
// Writes one forecast of at most 280 characters to /output/entry.txt.
// The call: $49,850 BTC/USD at 21:00 WIB (14:00 UTC) on 5 December 2026.
//
// The forecast text is assembled from the evidence table below instead of
// being stored as one opaque string, so the path from data to number stays
// auditable: every segment of the sentence is built from the anchor it
// cites, the segments are joined, and the assembled text is length-checked
// before anything is written. Sources (checked 4 Dec 2026): Finnhub/Binance
// closes and spot, Economic Times on the realized price, FXStreet on flows.
// This is a competition forecast, not financial advice.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Market anchors, all BTC/USD, checked 4 December 2026.
const anchors = {
  dec1Close: 59696, // Finnhub/Binance close, 1 Dec
  dec4Spot: 51246, // Finnhub/Binance spot, 4 Dec 07:01 UTC, about -10% on the day
  realizedPrice: 52884, // on-chain cost basis BTC broke below on 3 Dec (Economic Times)
  etfOutflowDays: 9, // straight days of spot ETF outflows into 1 Dec (FXStreet)
};

// The call itself, and the hour it is for. The invalidation level is the
// realized price: it was support on the way down, so a reclaim of it before
// the target hour breaks the momentum case and voids the call.
const targetPrice = 49850;
const targetHour = '21:00 WIB (14:00 UTC), 5 Dec 2026';
const invalidation = anchors.realizedPrice;

const usd = (n: number): string => `$${n.toLocaleString('en-US')}`;

// One segment per thing the judge weighs: the definite call, the concrete
// evidence, the path from evidence to number, and the risk clause.
const segments = [
  `${usd(targetPrice)} BTC/USD at ${targetHour}.`,
  `BTC fell from ${usd(anchors.dec1Close)} (1 Dec) to ~${usd(anchors.dec4Spot)} (4 Dec), -10% in a day, breaking the ${usd(anchors.realizedPrice)} realized price;`,
  `after nine straight days of ETF outflows, momentum points lower.`,
  `A reclaim of ${usd(invalidation)} before the hour voids this call.`,
];
const forecast = segments.join(' ');

if ([...forecast].length > 280) throw new Error('forecast exceeds 280 characters');
if (!forecast.includes(usd(targetPrice))) throw new Error('forecast lost its target price');

// The path in one line: from the 4 Dec spot, the call needs one more leg of
// about -2.7% through the round $50,000 level — in line with the daily
// momentum above, and small next to the -14% already travelled since 1 Dec.
const finalLegPct = (targetPrice / anchors.dec4Spot - 1) * 100;
console.error(
  `path: ${usd(anchors.dec4Spot)} -> ${usd(targetPrice)} is a ${finalLegPct.toFixed(1)}% final leg; invalidation ${usd(invalidation)}.`,
);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), forecast, 'utf8');
console.log(forecast);
