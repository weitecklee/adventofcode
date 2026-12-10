import * as fs from "fs";
import * as path from "path";
import MinHeap from "../../utils/MinHeap";

const puzzleInput = fs
  .readFileSync(path.join(__dirname, "input.txt"), "utf-8")
  .split("\n\n");

interface Robot {
  origin: string;
  pos: number[];
}

const directions = [
  [0, 1],
  [1, 0],
  [0, -1],
  [-1, 0],
];

function solveRegion(region: string[]): number {
  const robots: Robot[] = [];
  for (let r = 0; r < region.length; r++) {
    for (let c = 0; c < region[r].length; c++) {
      if (region[r][c] === "@") {
        robots.push({ origin: `${r},${c}`, pos: [r, c] });
      }
    }
  }
  const stepsToShelter = new Map<string, number>();
  const stepsMemo = new Map<string, number>();
  const queue: [number, Robot][] = [];
  for (const robot of robots) {
    stepsToShelter.set(robot.origin, Infinity);
    MinHeap.push(queue, [0, robot]);
    stepsMemo.set(robot.origin, 0);
  }

  while (queue.length) {
    let [steps, robot] = MinHeap.pop(queue) as [number, Robot];
    if (region[robot.pos[0]][robot.pos[1]] === "S") {
      stepsToShelter.set(robot.origin, steps);
      continue;
    }
    steps++;
    if (stepsToShelter.get(robot.origin)! <= steps) {
      continue;
    }
    for (const [dr, dc] of directions) {
      const newPos = [robot.pos[0] + dr, robot.pos[1] + dc];
      const newPosStr = newPos.join(",");
      if (
        newPos[0] < 0 ||
        newPos[1] < 0 ||
        newPos[0] >= region.length ||
        newPos[1] >= region[newPos[0]].length
      ) {
        continue;
      }
      if (region[newPos[0]][newPos[1]] === "#") {
        continue;
      }
      if (stepsMemo.get(newPosStr) ?? Infinity < steps) {
        continue;
      }
      stepsMemo.set(newPosStr, steps);
      MinHeap.push(queue, [steps, { origin: robot.origin, pos: newPos }]);
    }
  }
  return stepsToShelter.values().reduce((a, b) => a + b);
}

function part1(puzzleInput: string[]): number {
  return puzzleInput.reduce((a, b) => a * solveRegion(b.split("\n")), 1);
}

console.log(part1(puzzleInput));
