import * as fs from "fs";
import * as path from "path";

const puzzleInput = fs.readFileSync(path.join(__dirname, "input.txt"), "utf-8");

function calcDistances(pattern: string): Map<string, Map<string, number>> {
  const distanceMap = new Map<string, Map<string, number>>();
  const waypointPattern = pattern + pattern;

  for (let i = 0; i < pattern.length; i++) {
    distanceMap.set(waypointPattern[i], new Map<string, number>());
    const currMap = distanceMap.get(waypointPattern[i])!;
    for (let j = 1; j < pattern.length + 1; j++) {
      currMap.set(waypointPattern[i + j], j);
    }
  }
  return distanceMap;
}

function part1(prog: string, pattern: string): number {
  const distanceMap = calcDistances(pattern);
  let currWaypoint = pattern[0];
  let res = 0;
  for (let i = 0; i < prog.length; i++) {
    const destination = prog[i];
    res += distanceMap.get(currWaypoint)!.get(destination)!;
    currWaypoint = destination;
  }
  return res;
}

function part2(prog: string, pattern: string): number {
  const countMap = new Map<string, number>();
  for (const letter of prog) {
    countMap.set(letter, (countMap.get(letter) ?? 0) + 1);
  }
  const distanceMap = calcDistances(pattern);
  let currWaypoint = pattern[0];
  let res = 0;
  while (countMap.size > 0) {
    let destination = "";
    let dist = 0;
    for (const [k, v] of distanceMap.get(currWaypoint)!) {
      if (v > dist && countMap.has(k)) {
        destination = k;
        dist = v;
      }
    }
    if (currWaypoint === destination) {
      res += dist * countMap.get(destination)!;
      countMap.delete(destination);
    } else {
      res += distanceMap.get(currWaypoint)!.get(destination)!;
      countMap.set(destination, countMap.get(destination)! - 1);
    }
    currWaypoint = destination;
  }
  return res;
}

const pattern = "roygbv";
console.log(part1(puzzleInput, pattern));
console.log(part2(puzzleInput, pattern));
