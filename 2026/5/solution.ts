import * as fs from "fs";
import * as path from "path";

const puzzleInput = fs
  .readFileSync(path.join(__dirname, "input.txt"), "utf-8")
  .split(" ");

function calculate(screen: number, command: string): number {
  if (command === "[bksp]") {
    return Math.trunc(screen / 10);
  }
  if (command === "[oct]") {
    return Number(screen.toString(8));
  }
  const nums = command.match(/\d+/g)!.map(Number);
  if (command.includes("->")) {
    return Number(
      screen.toString().replaceAll(nums[0].toString(), nums[1].toString()),
    );
  }
  if (command.includes("*")) {
    return screen * nums[0];
  }
  if (command.includes("/")) {
    return Math.floor(screen / nums[0]);
  }
  return screen * 10 + nums[0];
}

function part1(commands: string[]): number {
  let queue: string[][] = [[]];
  for (let i = 0; i < 3; i++) {
    const tmp: string[][] = [];
    for (let j = 0; j < queue.length; j++) {
      for (const com of commands) {
        tmp.push([...queue[j], com]);
      }
    }
    queue = queue.concat(tmp);
  }
  const reachable = new Set<number>();
  for (const entry of queue) {
    let screen = 0;
    for (const com of entry) {
      screen = calculate(screen, com);
    }
    reachable.add(screen);
  }
  return Array.from(reachable).reduce((a, b) => a + b);
}

function part2(commands: string[]): number {
  const reachable = new Set<number>();
  const queue = [0];
  for (let i = 0; i < queue.length; i++) {
    for (const com of commands) {
      const res = calculate(queue[i], com);
      if (res > 9999 || reachable.has(res)) {
        continue;
      }
      reachable.add(res);
      queue.push(res);
    }
  }
  return Array.from(reachable).reduce((a, b) => a + b);
}

console.log(part1(puzzleInput));
console.log(part2(puzzleInput));
