import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession: string =
  "I cut your Wi-Fi at 2 a.m. on purpose; after carrying your 47 open tabs all day, even I deserve one quiet hour alone.";

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function main(): void {
  const directory = outputDirectory();
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "entry.txt"), `${confession}\n`, "utf8");
  console.log(confession);
}

main();
