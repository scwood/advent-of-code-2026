import { readFileSync } from "fs";

type Waypoint = "r" | "o" | "y" | "g" | "b" | "v";

const distances: Record<Waypoint, Record<Waypoint, number>> = {
  r: {
    r: 6,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
  },
  o: {
    r: 5,
    o: 6,
    y: 1,
    g: 2,
    b: 3,
    v: 4,
  },
  y: {
    r: 4,
    o: 5,
    y: 6,
    g: 1,
    b: 2,
    v: 3,
  },
  g: {
    r: 3,
    o: 4,
    y: 5,
    g: 6,
    b: 1,
    v: 2,
  },
  b: {
    r: 2,
    o: 3,
    y: 4,
    g: 5,
    b: 6,
    v: 1,
  },
  v: {
    r: 1,
    o: 2,
    y: 3,
    g: 4,
    b: 5,
    v: 6,
  },
};

function main(argv: string[]): void {
  const inputFilePath = argv[2];
  if (!inputFilePath) {
    console.error("Error: input file is required");
    process.exitCode = 1;
    return;
  }

  const input = readFileSync(inputFilePath).toString();
  const waypoints = input.split("") as Waypoint[];
  const sortedWaypoints = sortWaypointsForMaxDistance(waypoints);

  let currentWaypoint: Waypoint = "r";
  let result = 0;

  for (const nextWaypoint of sortedWaypoints) {
    result += distances[currentWaypoint][nextWaypoint];
    currentWaypoint = nextWaypoint;
  }

  console.log(result);
}

function sortWaypointsForMaxDistance(waypoints: Waypoint[]): Waypoint[] {
  return [...waypoints].sort((a, b) => {
    return distances["r"][b] - distances["r"][a];
  });
}

main(process.argv);
