import { readFileSync } from "fs";

function main(argv: string[]): void {
  const inputFilePath = argv[2];
  if (!inputFilePath) {
    console.error(`Error: input file is required`);
    process.exitCode = 1;
    return;
  }

  const input = readFileSync(inputFilePath).toString();
  const ids = input.split("\n");

  const counts: Map<number, number> = new Map();
  for (const idString of ids) {
    const id = parseInt(idString);
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  const sorted = counts
    .entries()
    .toArray()
    .sort((a, b) => a[1] - b[1]);

  let result = 1;
  for (let i = 0; i < 3; i++) {
    const id = sorted[i]?.[0] ?? 0;
    result *= id;
  }
  console.log(result);
}

main(process.argv);
