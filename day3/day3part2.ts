import { readFileSync } from "fs";

function main(argv: string[]): void {
  const inputFilePath = argv[2];
  if (!inputFilePath) {
    console.error("Error: input file is required");
    process.exitCode = 1;
    return;
  }

  const input = readFileSync(inputFilePath).toString();
  const lines = input.split("\n").map((line) => line.trim());
  const grid = lines.map((line) => line.split(""));

  let numberOfSquares = 0;

  for (let y1 = 0; y1 < grid.length; y1++) {
    const lineLength = grid[y1]?.length ?? 0;
    for (let x1 = 0; x1 < lineLength; x1++) {
      if (grid[y1]?.[x1] === "#") {
        for (let y2 = y1; y2 < grid.length; y2++) {
          for (let x2 = x1 + 1; x2 < lineLength; x2++) {
            if (grid[y2]?.[x2] === "#") {
              const xDiff = x2 - x1;
              const yDiff = y2 - y1;
              const x3 = x1 - yDiff;
              const y3 = y1 + xDiff;
              const x4 = x2 - yDiff;
              const y4 = y2 + xDiff;
              if (grid[y3]?.[x3] === "#" && grid[y4]?.[x4] === "#") {
                numberOfSquares += 1;
              }
            }
          }
        }
      }
    }
  }

  console.log(numberOfSquares);
}

main(process.argv);
