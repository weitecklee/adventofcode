import * as fs from "fs";
import * as path from "path";

const puzzleInput = fs
  .readFileSync(path.join(__dirname, "input.txt"), "utf-8")
  .split("\n");

const pointMap = new Map<string, Point>();

class Point {
  id: string;
  locLine: string;
  loc: number[];
  isLocated: boolean;
  constructor(id: string, locLine: string) {
    this.id = id;
    this.loc = [0, 0];
    this.isLocated = false;
    this.locLine = locLine;
  }

  getLoc(): number[] {
    if (!this.isLocated) {
      const locations = this.locLine.match(/[A-Z]+/g);
      const nums = this.locLine.match(/\-?\d+/g)?.map(Number);
      if (this.locLine.includes("between")) {
        const loc1 = pointMap.get(locations![0])!.getLoc();
        const loc2 = pointMap.get(locations![1])!.getLoc();
        this.loc = [(loc1[0] + loc2[0]) / 2, (loc1[1] + loc2[1]) / 2];
      } else if (this.locLine.includes("from")) {
        const loc1 = pointMap.get(locations![0])!.getLoc();
        this.loc = [loc1[0] + nums![0], loc1[1] + nums![1]];
      } else {
        this.loc = nums!;
      }
    }
    return this.loc;
  }
}

function parseInput(puzzleInput: string[], pointMap: Map<string, Point>) {
  for (const line of puzzleInput) {
    const parts = line.split(" is ");
    pointMap.set(parts[0], new Point(parts[0], parts[1]));
  }
}

function part1(pointMap: Map<string, Point>): string {
  return pointMap.get("SHOVEL")!.getLoc().join(",");
}

function part2(pointMap: Map<string, Point>): string {
  // return pointMap.get("X")!.getLoc().join(",");
  return "TODO";
}

parseInput(puzzleInput, pointMap);
console.log(part1(pointMap));
console.log(part2(pointMap));
