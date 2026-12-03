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

  for (let y = 0; y < grid.length; y++) {
    const lineLength = grid[y]?.length ?? 0;
    for (let x = 0; x < lineLength; x++) {
      if (grid[y]?.[x] === "#") {
        for (let x2 = x + 1; x2 < lineLength; x2++) {
          if (grid[y]?.[x2] === "#") {
            const sideLength = x2 - x;
            const y2 = y + sideLength;
            if (grid[y2]?.[x] === "#" && grid[y2]?.[x2] === "#") {
              numberOfSquares += 1;
            }
          }
        }
      }
    }
  }

  console.log(numberOfSquares);
}

main(process.argv);
