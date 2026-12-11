import { mkdirSync, writeFileSync } from "node:fs";

// makefun-laptop-dying: a dying laptop's last line, 1-120 characters.
// Judge weighs, in order: clearly a laptop dying at 1% with a flickering
// screen; a laugh on first read with a real twist; a distinct laptop
// voice; short and sharp; fresh, not a stock charger/saving/light line.
// So the flicker itself is the joke: the owner misreads a dying screen
// as flirting, and the laptop spends its last percent correcting them.
const line =
  "Stop winking back. I'm flickering, not flirting — I'm dying.";

if (line.length === 0 || line.length > 120) {
  throw new Error(`line must be 1-120 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
