import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_FILE = "/output/entry.txt";
const ENTRY =
  "Yesterday's me set 6:30 drunk on optimism, so today's me is staging a coup with the snooze button.";

mkdirSync(dirname(OUTPUT_FILE), { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY + "\n", "utf8");
console.log(ENTRY);
