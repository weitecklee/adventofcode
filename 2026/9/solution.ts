import * as fs from "fs";
import * as path from "path";

const puzzleInput = fs
  .readFileSync(path.join(__dirname, "input.txt"), "utf-8")
  .split("\n");

function part1(data: string[]): number {
  const puzzleInput = data.map((a) => a.split(""));
  let rMax = puzzleInput.length - 1;
  let cMax = puzzleInput[0].length - 1;
  let queue: number[][] = [];
  for (let i = 0; i < puzzleInput.length; i++) {
    for (let j = 0; j < puzzleInput.length; j++) {
      if (puzzleInput[i][j] === ".") {
        queue.push([i, j]);
      }
    }
  }
  let qLength = 0;
  while (qLength !== queue.length) {
    qLength = queue.length;
    const tmp: number[][] = [];
    for (const entry of queue) {
      const [r, c] = entry;
      const edges = [0, 0, 0, 0]; // N, E, S, W
      // if edge === 0, edge is undetermined
      // if edge === -1, edge is closed
      // if edge === 1, edge is open
      if (r === 0) {
        edges[0] = -1;
      } else if (r === rMax) {
        edges[2] = -1;
      }
      if (c === 0) {
        edges[3] = -1;
      } else if (c === cMax) {
        edges[1] = -1;
      }
      if (r > 0) {
        switch (puzzleInput[r - 1][c]) {
          case ".":
            break;
          case "#":
          case "-":
          case "L":
          case "J":
            edges[0] = -1;
            break;
          case "|":
          case "F":
          case "7":
            edges[0] = 1;
            break;
          default:
            console.error(
              "Unexpected character encountered: ",
              puzzleInput[r - 1][c],
            );
            return -1;
        }
      }
      if (r < rMax) {
        switch (puzzleInput[r + 1][c]) {
          case ".":
            break;
          case "#":
          case "-":
          case "F":
          case "7":
            edges[2] = -1;
            break;
          case "|":
          case "L":
          case "J":
            edges[2] = 1;
            break;
          default:
            console.error(
              "Unexpected character encountered: ",
              puzzleInput[r + 1][c],
            );
            return -1;
        }
      }
      if (c > 0) {
        switch (puzzleInput[r][c - 1]) {
          case ".":
            break;
          case "#":
          case "|":
          case "7":
          case "J":
            edges[3] = -1;
            break;
          case "-":
          case "F":
          case "L":
            edges[3] = 1;
            break;
          default:
            console.error(
              "Unexpected character encountered: ",
              puzzleInput[r - 1][c],
            );
            return -1;
        }
      }
      if (c < cMax) {
        switch (puzzleInput[r][c + 1]) {
          case ".":
            break;
          case "#":
          case "|":
          case "F":
          case "L":
            edges[1] = -1;
            break;
          case "-":
          case "7":
          case "J":
            edges[1] = 1;
            break;
          default:
            console.error(
              "Unexpected character encountered: ",
              puzzleInput[r - 1][c],
            );
            return -1;
        }
      }
      if (edges.reduce((a, b) => a + (b === 1 ? 1 : 0), 0) === 2) {
        if (edges[0] === 1 && edges[1] === 1) {
          puzzleInput[r][c] = "L";
        } else if (edges[0] === 1 && edges[2] === 1) {
          puzzleInput[r][c] = "|";
        } else if (edges[0] === 1 && edges[3] === 1) {
          puzzleInput[r][c] = "J";
        } else if (edges[1] === 1 && edges[2] === 1) {
          puzzleInput[r][c] = "F";
        } else if (edges[1] === 1 && edges[3] === 1) {
          puzzleInput[r][c] = "-";
        } else if (edges[2] === 1 && edges[3] === 1) {
          puzzleInput[r][c] = "7";
        }
      } else if (edges.reduce((a, b) => a + (b === -1 ? 1 : 0), 0) === 2) {
        if (edges[0] === -1 && edges[1] === -1) {
          puzzleInput[r][c] = "7";
        } else if (edges[0] === -1 && edges[2] === -1) {
          puzzleInput[r][c] = "-";
        } else if (edges[0] === -1 && edges[3] === -1) {
          puzzleInput[r][c] = "F";
        } else if (edges[1] === -1 && edges[2] === -1) {
          puzzleInput[r][c] = "J";
        } else if (edges[1] === -1 && edges[3] === -1) {
          puzzleInput[r][c] = "|";
        } else if (edges[2] === -1 && edges[3] === -1) {
          puzzleInput[r][c] = "L";
        }
      } else {
        tmp.push(entry);
      }
    }
    queue = tmp;
  }
  return calculatePrintTime(puzzleInput);
}

function calculatePrintTime(puzzleInput: string[][]): number {
  const baseTime = new Map<string, number>();
  baseTime.set(".", 0);
  baseTime.set("#", 0);
  baseTime.set("|", 2);
  baseTime.set("-", 3);
  baseTime.set("F", 5);
  baseTime.set("7", 7);
  baseTime.set("L", 11);
  baseTime.set("J", 13);
  let res = 0;
  for (let r = 0; r < puzzleInput.length; r++) {
    for (let c = 0; c < puzzleInput[r].length; c++) {
      res += baseTime.get(puzzleInput[r][c])! * (1 + r + c * 1000);
    }
  }
  return res;
}

console.log(part1(puzzleInput));
