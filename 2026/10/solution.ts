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
      if (region[newPos[0]][newPos[1]] === "#") {
        continue;
      }
      if (stepsMemo.get(newPosStr) ?? Infinity <= steps) {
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

function toMemoString(robots: Robot[]): string {
  return robots.map((r) => r.pos.join(",")).join(",");
}

function genScoreMap(region: string[]): Map<string, number> {
  const scoreMap = new Map<string, number>();
  const queue: number[][] = [];
  for (let r = 0; r < region.length; r++) {
    for (let c = 0; c < region[r].length; c++) {
      if (region[r][c] === "S") {
        queue.push([0, r, c]);
        scoreMap.set([r, c].join(","), 0);
      }
    }
  }
  for (let i = 0; i < queue.length; i++) {
    const [score, r, c] = queue[i];
    for (const [dr, dc] of directions) {
      const [r2, c2] = [r + dr, c + dc];
      if (scoreMap.has([r2, c2].join(","))) {
        continue;
      }
      if (region[r2][c2] === "#") {
        continue;
      }
      queue.push([score + 1, r2, c2]);
      scoreMap.set([r2, c2].join(","), score + 1);
    }
  }

  return scoreMap;
}

function calculateScore(
  scoreMap: Map<string, number>,
  robots: Robot[],
): number {
  // return robots.reduce((a, b) => a + scoreMap.get(b.pos.join(","))!, 0);
  return Math.max(...robots.map((r) => scoreMap.get(r.pos.join(","))!));
}

function solveRegion2(region: string[]): number {
  const robots: Robot[] = [];
  for (let r = 0; r < region.length; r++) {
    for (let c = 0; c < region[r].length; c++) {
      if (region[r][c] === "@") {
        robots.push({ origin: `${r},${c}`, pos: [r, c] });
      }
    }
  }
  const scoreMap = genScoreMap(region);
  const stepsMemo = new Map<string, number>();
  let queue: [number, number, Robot[]][] = [];
  MinHeap.push(queue, [calculateScore(scoreMap, robots), 0, robots]);
  stepsMemo.set(toMemoString(robots), 0);
  while (queue.length) {
    let [_, steps, robots] = MinHeap.pop(queue) as [number, number, Robot[]];
    if (robots.every((r) => region[r.pos[0]][r.pos[1]] === "S")) {
      console.log(steps);
      return steps;
    }
    steps++;
    for (const [dr, dc] of directions) {
      const newRobots: Robot[] = [];
      for (const rob of robots) {
        const newPos = [rob.pos[0] + dr, rob.pos[1] + dc];
        if (region[newPos[0]][newPos[1]] === "#") {
          newRobots.push({ origin: rob.origin, pos: rob.pos });
        } else {
          newRobots.push({ origin: rob.origin, pos: newPos });
        }
      }
      const memoStr = toMemoString(newRobots);
      if (stepsMemo.get(memoStr) ?? Infinity <= steps) {
        continue;
      }
      stepsMemo.set(memoStr, steps);
      MinHeap.push(queue, [
        2 * steps + calculateScore(scoreMap, newRobots),
        steps,
        newRobots,
      ]);
    }
  }
  return -1;
}

function part2(puzzleInput: string[]): number {
  return puzzleInput.reduce((a, b) => a * solveRegion2(b.split("\n")), 1);
}

console.log(part1(puzzleInput));
console.log(part2(puzzleInput));
