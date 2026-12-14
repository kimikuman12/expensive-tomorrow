// Generates screenshots/entry.svg — a judge-legible card of the entry.
// Run manually during development only; main.ts never calls this and
// never writes screenshots, so the read-only grader run stays clean.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Sorry it's late: the deck was done at 9, but I spent six hours making it look like it took until 5, and by the time it looked expensive, it was tomorrow.";

// Wrap to ~52 chars per line for the card.
const words = line.split(" ");
const rows = [];
let row = "";
for (const word of words) {
  if ((row + " " + word).trim().length > 52) {
    rows.push(row.trim());
    row = word;
  } else {
    row += " " + word;
  }
}
if (row.trim()) rows.push(row.trim());

const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const textRows = rows
  .map(
    (r, i) =>
      `  <text x="60" y="${150 + i * 42}" font-family="Georgia, serif" font-size="30" fill="#f5efe4">${esc(r)}</text>`,
  )
  .join("\n");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="420" viewBox="0 0 1000 420">
  <rect width="1000" height="420" fill="#17141f"/>
  <rect x="24" y="24" width="952" height="372" rx="16" fill="none" stroke="#c9a45c" stroke-width="2"/>
  <text x="60" y="82" font-family="Georgia, serif" font-size="24" letter-spacing="4" fill="#c9a45c">IT LOOKED EXPENSIVE BY TOMORROW</text>
${textRows}
  <text x="60" y="368" font-family="monospace" font-size="18" fill="#8f87a3">one line · ${line.length}/280 characters · the honest excuse</text>
</svg>
`;

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
mkdirSync(join(root, "screenshots"), { recursive: true });
writeFileSync(join(root, "screenshots", "entry.svg"), svg, "utf8");
console.log(`wrote screenshots/entry.svg (${line.length}/280 chars, ${rows.length} rows)`);
