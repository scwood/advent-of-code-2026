import { readFileSync } from "fs";

function main(argv: string[]): void {
  const inputFilePath = argv[2];
  if (!inputFilePath) {
    console.error("Error: input file is required");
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

  const sortedCounts = counts
    .entries()
    .toArray()
    .sort((a, b) => a[1] - b[1]);

  const result = sortedCounts
    .slice(0, 3)
    .map(([id]) => id)
    .reduce((product, id) => product * id, 1);

  console.log(result);
}

main(process.argv);
