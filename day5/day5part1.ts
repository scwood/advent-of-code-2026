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
  const buttonCombinations: string[][] = [];

  // single button press
  for (const button of buttons) {
    buttonCombinations.push([button]);
  }

  // double button press
  for (const button1 of buttons) {
    for (const button2 of buttons) {
      buttonCombinations.push([button1, button2]);
    }
  }

  // triple button press
  for (const button1 of buttons) {
    for (const button2 of buttons) {
      for (const button3 of buttons) {
        buttonCombinations.push([button1, button2, button3]);
      }
    }
  }

  const uniqueAnswers = new Set<number>();
  for (const combination of buttonCombinations) {
    let currentValue = 0;
    for (const button of combination) {
      currentValue = pressButton(currentValue, button);
    }
    uniqueAnswers.add(currentValue);
  }

  const sum = uniqueAnswers
    .values()
    .reduce((accumulator, n) => accumulator + n, 0);
  console.log(sum);
}

function pressButton(currentValue: number, button: string): number {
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
