import * as fs from "fs";
import * as path from "path";

const puzzleInput = fs
  .readFileSync(path.join(__dirname, "input.txt"), "utf-8")
  .split("\n");

function parseInput(data: string[]): [string, number, number] {
  const seed = data[0].split(": ")[1];
  const start = Number(data[1].split(": ")[1]);
  const length = Number(data[2].split(": ")[1]);
  return [seed, start, length];
}

function determinePassword(
  seed: string,
  start: number,
  length: number,
): string {
  let password = seed;
  let n = 1;
  while (password.length < start + length) {
    password += password
      .slice(n - 1, 2 * n - 1)
      .split("")
      .reverse()
      .join("");
    n++;
  }
  return password.slice(start - 1, start + length - 1);
}

const [seed, start, length] = parseInput(puzzleInput);
console.log(determinePassword(seed, start, length));
// console.log(determinePassword(seed, start + 100000000000000, length));
