import { readFileSync } from "fs";

interface Coordinate {
  x: number;
  y: number;
}

interface AbsoluteFact {
  factType: "absolute";
  id: string;
  coordinate: Coordinate;
}

interface RelativeFact {
  factType: "relative";
  id: string;
  fromId: string;
  fromCoordinate: Coordinate;
}

interface BetweenFact {
  factType: "between";
  id: string;
  betweenIdA: string;
  betweenIdB: string;
}

type Fact = AbsoluteFact | RelativeFact | BetweenFact;

function main(argv: string[]): void {
  const inputFilePath = argv[2];
  if (!inputFilePath) {
    console.error("Error: input file is required");
    process.exitCode = 1;
    return;
  }

  const input = readFileSync(inputFilePath).toString();
  const factStrings = input.split("\n").map((line) => line.trim());
  const facts = factStrings.map(parseFact).filter((fact) => fact !== null);
  const locations = processAllFacts(facts);

  const shovelLocation = locations["SHOVEL"];
  if (!shovelLocation) {
    console.error("Failed to find shovel location");
    process.exitCode = 1;
    return;
  }

  console.log(`${shovelLocation.x},${shovelLocation.y}`);
}

function parseFact(factString: string): Fact | null {
  const absoluteMatch = factString.match(/^(\w+) is at ([+-]?\d+),([+-]?\d+)$/);
  if (absoluteMatch) {
    const [, id, x, y] = absoluteMatch;
    if (!id || !x || !y) {
      return null;
    }
    return {
      factType: "absolute",
      id,
      coordinate: { x: parseInt(x), y: parseInt(y) },
    };
  }

  const relativeMatch = factString.match(
    /^(\w+) is ([+-]?\d+),([+-]?\d+) from (\w+)$/,
  );
  if (relativeMatch) {
    const [, id, x, y, fromId] = relativeMatch;
    if (!id || !x || !y || !fromId) {
      return null;
    }
    return {
      factType: "relative",
      id,
      fromId,
      fromCoordinate: { x: parseInt(x), y: parseInt(y) },
    };
  }

  const betweenMatch = factString.match(/^(\w+) is between (\w+) and (\w+)$/);
  if (betweenMatch) {
    const [, id, betweenIdA, betweenIdB] = betweenMatch;
    if (!id || !betweenIdA || !betweenIdB) {
      return null;
    }
    return { factType: "between", id, betweenIdA, betweenIdB };
  }

  return null;
}

function processAllFacts(facts: Fact[]): Record<string, Coordinate> {
  const locations: Record<string, Coordinate> = {};
  let toBeProcessed = [...facts];

  while (!locations["SHOVEL"]) {
    const nextBatch = toBeProcessed.filter((fact) => {
      return !processFact(fact, locations);
    });
    toBeProcessed = nextBatch;
  }
  return locations;
}

function processFact(
  fact: Fact,
  locations: Record<string, Coordinate>,
): boolean {
  if (fact.factType === "absolute") {
    locations[fact.id] = fact.coordinate;
    return true;
  }

  if (fact.factType === "relative") {
    const fromLocation = locations[fact.fromId];
    if (!fromLocation) {
      return false;
    }
    locations[fact.id] = {
      x: fromLocation.x + fact.fromCoordinate.x,
      y: fromLocation.y + fact.fromCoordinate.y,
    };
    return true;
  }

  if (fact.factType === "between") {
    const locationA = locations[fact.betweenIdA];
    const locationB = locations[fact.betweenIdB];
    if (!locationA || !locationB) {
      return false;
    }
    locations[fact.id] = {
      x: (locationA.x + locationB.x) / 2,
      y: (locationA.y + locationB.y) / 2,
    };
    return true;
  }

  return false;
}

main(process.argv);
