// Bitcoin Price Call: One Number, One Case — make.fun entry (Node 22, stdlib only).
// Writes one forecast of at most 280 characters to /output/entry.txt.
// The call: $49,850 BTC/USD at 21:00 WIB (14:00 UTC) on 5 December 2026.
// Anchors (checked 4 Dec 2026): Finnhub/Binance BTC/USDT $59,696 close on
// 1 Dec, ~$51,246 at 07:01 UTC on 4 Dec (-10.1% that day); Economic Times
// reported BTC below its $52,884 realized price on 3 Dec; FXStreet reported
// nine straight days of spot ETF outflows into 1 Dec and November closing
// down 23.1% at $59,530. This is a competition forecast, not financial advice.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const forecast =
  "$49,850 BTC/USD at 21:00 WIB (14:00 UTC), 5 Dec 2026. BTC fell from $59,696 (1 Dec) to ~$51,246 (4 Dec), -10% in a day, breaking the $52,884 realized price; after nine straight days of ETF outflows, momentum points lower. A reclaim of $52,884 before the hour voids this call.";

if ([...forecast].length > 280) throw new Error('forecast exceeds 280 characters');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), forecast, 'utf8');
console.log(forecast);
