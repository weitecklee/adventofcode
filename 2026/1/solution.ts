import * as fs from "fs";
import * as path from "path";

const puzzleInput = fs
  .readFileSync(path.join(__dirname, "input.txt"), "utf-8")
  .split("\n");

function parseInput(data: string[]): number[] {
  const ids = data.map(Number);
  const idCountMap = new Map<number, number>();
  for (const id of ids) {
    idCountMap.set(id, (idCountMap.get(id) ?? 0) + 1);
  }
  const idsSorted = [...idCountMap.keys()];
  idsSorted.sort((a, b) => idCountMap.get(b)! - idCountMap.get(a)!);
  return idsSorted;
}

function part1(idsSorted: number[]): number {
  return idsSorted[0] * idsSorted[1] * idsSorted[2];
}

function part2(idsSorted: number[]): number {
  const n = idsSorted.length;
  return idsSorted[n - 1] * idsSorted[n - 2] * idsSorted[n - 3];
}

const idsSorted = parseInput(puzzleInput);

console.log(part1(idsSorted));
console.log(part2(idsSorted));
