import { readFileSync } from "fs";

function main(argv: string[]): void {
  const inputFilePath = argv[2];
  if (!inputFilePath) {
    console.error("Error: input file is required");
    process.exitCode = 1;
    return;
  }

  const input = readFileSync(inputFilePath).toString();
  const buttons = input.split(" ").map((button) => button.slice(1, -1));
  const answers = new Set<number>();

  pressButtons(0, buttons, answers);

  const sum = answers.values().reduce((accumulator, n) => accumulator + n, 0);
  console.log(sum);
}

function pressButtons(
  currentValue: number,
  buttons: string[],
  answers: Set<number>,
) {
  if (answers.has(currentValue)) {
    return;
  }
  if (currentValue.toString().length > 4) {
    return;
  }
  answers.add(currentValue);
  for (const button of buttons) {
    const nextValue = calculateNextValue(currentValue, button);
    pressButtons(nextValue, buttons, answers);
  }
}

function calculateNextValue(currentValue: number, button: string): number {
  if (button.length === 1) {
    return parseInt(currentValue.toString() + button);
  } else if (button.charAt(0) === "*") {
    const multiplier = parseInt(button.charAt(1));
    return currentValue * multiplier;
  } else if (button.charAt(0) === "/") {
    const divisor = parseInt(button.charAt(1));
    return Math.floor(currentValue / divisor);
  } else if (button.includes("->")) {
    const searchValue = button.charAt(0);
    const replaceValue = button.charAt(button.length - 1);
    return parseInt(
      currentValue.toString().replaceAll(searchValue, replaceValue),
    );
  } else if (button.includes("oct")) {
    return parseInt(currentValue.toString(8));
  } else {
    return parseInt(currentValue.toString().slice(0, -1)) || 0;
  }
}

main(process.argv);
