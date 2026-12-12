// Restart Required to Update, final round: the honest popup about the
// update that only schedules the next restart, written to
// /output/entry.txt exactly as chosen.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Restart required to finish installing an update whose only " +
  "visible change is that it will ask you to restart again " +
  "tomorrow. [Restart Now] [See You Tomorrow]";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
