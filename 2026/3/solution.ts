import * as fs from "fs";
import * as path from "path";

const puzzleInput = fs
  .readFileSync(path.join(__dirname, "input.txt"), "utf-8")
  .split("\n");

function formsSquare(
  row: number,
  col1: number,
  col2: number,
  puzzleInput: string[],
): boolean {
  const d = col2 - col1;
  if (row + d >= puzzleInput.length) {
    return false;
  }
  return (
    puzzleInput[row + d][col1] === "#" && puzzleInput[row + d][col2] === "#"
  );
}

function part1(puzzleInput: string[]): number {
  let res = 0;
  for (let row = 0; row < puzzleInput.length - 1; row++) {
    for (let col1 = 0; col1 < puzzleInput[row].length - 1; col1++) {
      if (puzzleInput[row][col1] === "#") {
        for (let col2 = col1 + 1; col2 < puzzleInput[row].length; col2++) {
          if (
            puzzleInput[row][col2] === "#" &&
            formsSquare(row, col1, col2, puzzleInput)
          ) {
            res++;
          }
        }
      }
    }
  }
  return res;
}

function convertToCoordinates(s: string): number[] {
  return s.split(",").map(Number);
}

function convertToString(i: number, j: number): string {
  return i + "," + j;
}

function listTrees(puzzleInput: string[]): string[] {
  const treeArray: string[] = [];
  for (let i = 0; i < puzzleInput.length; i++) {
    for (let j = 0; j < puzzleInput[i].length; j++) {
      if (puzzleInput[i][j] === "#") {
        treeArray.push(convertToString(i, j));
      }
    }
  }
  return treeArray;
}

function makeRotatedSquare(s1: string, s2: string): string[] {
  let c1 = convertToCoordinates(s1);
  let c2 = convertToCoordinates(s2);
  const h = c2[0] - c1[0];
  const w = c2[1] - c1[1];
  const c3 = [c1[0] + w, c1[1] - h];
  const c4 = [c3[0] + h, c3[1] + w];
  const coords = [c1, c2, c3, c4];
  coords.sort((a, b) => {
    if (a[0] === b[0]) {
      return a[1] - b[1];
    }
    return a[0] - b[0];
  });
  return coords.map((a) => convertToString(a[0], a[1]));
}

function part2(puzzleInput: string[]): number {
  const treeArray = listTrees(puzzleInput);
  const treeSet = new Set<string>(treeArray);
  const squareSet = new Set<string>();
  for (let i = 0; i < treeArray.length - 1; i++) {
    for (let j = i + 1; j < treeArray.length; j++) {
      const coords = makeRotatedSquare(treeArray[i], treeArray[j]);
      if (coords.every((a) => treeSet.has(a))) {
        squareSet.add(coords.join(","));
      }
    }
  }
  return squareSet.size;
}

console.log(part1(puzzleInput));
console.log(part2(puzzleInput));
