import * as fs from "fs";
import * as path from "path";

const puzzleInput = fs
  .readFileSync(path.join(__dirname, "input.txt"), "utf-8")
  .split("\n");

function calcFewest(s: string): number {
  let res = s.length;
  let i = res;
  while (i > 1) {
    i--;
    let pass = true;
    for (let j = 0; j < i; j++) {
      let curr = "?";
      for (let k = 0; j + i * k < s.length; k++) {
        let check = s[j + i * k];
        if (check === "?") {
          continue;
        }
        if (curr === "?" && check !== "?") {
          curr = check;
        }
        if (curr !== "?" && curr !== check) {
          pass = false;
          break;
        }
      }
      if (!pass) {
        break;
      }
    }
    if (pass) {
      res = i;
    }
  }
  return res;
}
function part1(puzzleInput: string[]): number {
  return puzzleInput.reduce((a, b) => a + calcFewest(b), 0);
}

function part2(puzzleInput: string[]): number {
  const megaStr = puzzleInput.join("");
  return calcFewest(megaStr);
}

console.log(part1(puzzleInput));
console.log(part2(puzzleInput));
