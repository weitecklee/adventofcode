import * as fs from "fs";
import * as path from "path";

const puzzleInput = fs
  .readFileSync(path.join(__dirname, "input.txt"), "utf-8")
  .split("\n");

class Node {
  id: string;
  neighbors: Node[];
  constructor(id: string) {
    this.id = id;
    this.neighbors = [];
  }

  addNeighbor(n: Node) {
    this.neighbors.push(n);
  }

  distanceToNode(n: Node): number {
    const queue: [number, Node][] = [[0, this]];
    const checked: Set<Node> = new Set();
    for (let i = 0; i < queue.length; i++) {
      const [d, curr] = queue[i];
      for (const neighbor of curr.neighbors) {
        if (neighbor === n) {
          return d + 1;
        }
        if (checked.has(neighbor)) {
          continue;
        }
        checked.add(neighbor);
        queue.push([d + 1, neighbor]);
      }
    }
    return -1;
  }
}

function parseInput(puzzleInput: string[]): Map<string, Node> {
  const nodeMap = new Map<string, Node>();
  for (const line of puzzleInput) {
    const [left, right] = line.split("-");
    if (!nodeMap.has(left)) {
      nodeMap.set(left, new Node(left));
    }
    const leftNode = nodeMap.get(left)!;
    for (const n of right.split(",")) {
      if (!nodeMap.has(n)) {
        nodeMap.set(n, new Node(n));
      }
      const node = nodeMap.get(n)!;
      leftNode.addNeighbor(node);
      node.addNeighbor(leftNode);
    }
  }
  return nodeMap;
}

function part1(nodeMap: Map<string, Node>): string {
  const nodeSet = new Set(nodeMap.values());
  const queue: Node[] = [];
  for (const node of nodeMap.values()) {
    if (node.neighbors.length === 2) {
      queue.push(node);
      nodeSet.delete(node);
    }
  }
  for (let i = 0; i < queue.length; i++) {
    const curr = queue[i];
    for (const node of curr.neighbors) {
      if (nodeSet.has(node)) {
        queue.push(node);
        nodeSet.delete(node);
        if (nodeSet.size === 1) {
          return nodeSet.values().next().value!.id;
        }
      }
    }
  }
  return "";
}

/*
  Mostly solved part 2 on paper.
  I first tried solving by determining the distances from pt 2026 to the three
  given points and using those constraints, but it generated multiple points
  so I needed more known coordinates.
  I determined the coordinates of the corner nodes by getting candidates using
  distance to the three known points, plus the dimensions of the square grid
  using distances of corner points to each other.
  Fortunately with the additional four corner points, it narrowed them down
  to one possible candidate and thus the solution.
*/

function part2(nodeMap: Map<string, Node>): string {
  const node2026 = nodeMap.get("2026")!;
  const asd = [
    [47, 30, node2026.distanceToNode(nodeMap.get("1")!)],
    [29, 59, node2026.distanceToNode(nodeMap.get("2")!)],
    [56, 35, node2026.distanceToNode(nodeMap.get("3")!)],
    // The following four points are the corner coordinates for my input
    [20, 66, node2026.distanceToNode(nodeMap.get("358")!)],
    [60, 66, node2026.distanceToNode(nodeMap.get("36")!)],
    [20, 26, node2026.distanceToNode(nodeMap.get("624")!)],
    [60, 26, node2026.distanceToNode(nodeMap.get("385")!)],
  ];

  for (let x = 20; x <= 60; x++) {
    for (let y = 26; y <= 66; y++) {
      if (
        asd.every(([x1, y1, d1]) => Math.abs(x1 - x) + Math.abs(y1 - y) === d1)
      ) {
        return x + "," + y;
      }
    }
  }
  return "";
}

const nodeMap = parseInput(puzzleInput);
console.log(part1(nodeMap));
console.log(part2(nodeMap));
