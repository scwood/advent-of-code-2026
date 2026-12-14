import { readFileSync } from "fs";

// Parse into Map<id, id[]>
// Go node by node and place it

class LightNode {
  id: string;
  connections = new Set<string>();

  constructor(id: string) {
    this.id = id;
  }

  isCorner(): boolean {
    return this.connections.size == 2;
  }

  isEdge(): boolean {
    return this.connections.size == 3;
  }

  isInner(): boolean {
    return this.connections.size == 4;
  }
}

function main(argv: string[]): void {
  const inputFilePath = argv[2];
  if (!inputFilePath) {
    console.error("Error: input file is required");
    process.exitCode = 1;
    return;
  }

  const input = readFileSync(inputFilePath).toString();
  const lines = input.split("\n").map((line) => line.trim());
  const idToNode: Record<string, LightNode> = {};

  for (const line of lines) {
    const [id = ""] = line.split("-");
    idToNode[id] = new LightNode(id);
  }

  for (const line of lines) {
    const [id = "", connectionString = ""] = line.split("-");
    const connections = connectionString.split(",");
    for (const connection of connections) {
      idToNode[id]?.connections.add(connection);
      idToNode[connection]?.connections.add(id);
    }
  }

  const nodes = Object.values(idToNode);
  const firstCorner = nodes.find((node) => node.isCorner());
  if (!firstCorner) {
    throw new Error("bad input format");
  }

  const visited: Set<LightNode> = new Set();

  let firstInRow = firstCorner;

  console.log(idToNode);
}

function placeRow(
  firstInRow: LightNode,
  x: number,
  y: number,
  grid: LightNode[][],
): void {}

main(process.argv);
