import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line that sells sunscreen to a vampire.
const LIMIT = 199;
const text = "Six hundred years of night shifts and you've never seen what color the sea is. Sunscreen, SPF 9000, and it's waterproof, so the holy-water guys can't rinse it off.";

const n = [...text].length;
if (n < 1 || n > LIMIT || text.includes("\n")) throw new Error(`entry is ${n} characters`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
