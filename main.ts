// make.fun entry: "Bitcoin Prediction Price Tomorrow".
// Writes one short forecast (a USD price for the Dec 6, 2026 close plus reasoning)
// to /output/entry.txt. The text is embedded: nothing is fetched at run time.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FORECAST: string =
  "$48,350 at the Dec 6 close. Dec 4 fell $7,295, $52,850 to $45,555, on $1.1B of liquidations (80% longs): forced sellers are out, ETFs are shut, so shorts cover. A 38.2% retrace adds $2,787. Stalls under the $49,500 neckline; +/-$1,000 room. Wrong on a close below $45,000.";

// The grader reads /output/entry.txt; ENTRY_OUT only exists for local checks.
const OUT: string = process.env.ENTRY_OUT || "/output/entry.txt";

const length: number = Array.from(FORECAST).length;
if (length < 1 || length > 280 || FORECAST.trim().length === 0) {
  throw new Error("forecast must be 1 to 280 characters, got " + length);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, FORECAST, "utf8");
