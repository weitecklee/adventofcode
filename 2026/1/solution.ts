import * as fs from "fs";
import * as path from "path";

const puzzleInput = fs
  .readFileSync(path.join(__dirname, "input.txt"), "utf-8")
  .split("\n");

function parseInput(data: string[]): [number[], number[], Map<number, number>] {
  const ids = data.map(Number);
  const idsSorted = Array.from(new Set(ids));
  const idMap: Map<number, number> = new Map();
  for (const id of ids) {
    if (idMap.has(id)) {
      idMap.set(id, idMap.get(id)! + 1);
    } else {
      idMap.set(id, 1);
    }
  }
  idsSorted.sort((a, b) => idMap.get(b)! - idMap.get(a)!);
  return [ids, idsSorted, idMap];
}

function part1(idsSorted: number[]): number {
  return idsSorted[0] * idsSorted[1] * idsSorted[2];
}

function part2(idsSorted: number[]): number {
  const n = idsSorted.length - 1;
  return idsSorted[n] * idsSorted[n - 1] * idsSorted[n - 2];
}

const [ids, idsSorted, idMap] = parseInput(puzzleInput);

console.log(part1(idsSorted));
console.log(part2(idsSorted));
