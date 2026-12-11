import * as fs from "fs";
import * as path from "path";

const puzzleInput = fs
  .readFileSync(path.join(__dirname, "input.txt"), "utf-8")
  .split("\n");

function part1(puzzleInput: string[], item: number): number {
  for (const line of puzzleInput) {
    const nums = line.match(/-?\d+/g)!.map(Number);
    if (
      (line.includes(">") && item <= nums[1]) ||
      (line.includes("<") && item >= nums[1])
    ) {
      continue;
    }
    if (line.includes(" + ")) {
      item += nums[0];
    } else {
      item = nums[0] - item;
    }
  }
  return item;
}

console.log(part1(puzzleInput, 2026));
