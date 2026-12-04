import { error, log } from "node:console";

function getScore(actualP: string, nextP: string): number {
  const redMap = new Map([
    ["o", 1],
    ["y", 2],
    ["g", 3],
    ["b", 4],
    ["v", 5],
    ["r", 6],
  ]);

  const orangeMap = new Map([
    ["y", 1],
    ["g", 2],
    ["b", 3],
    ["v", 4],
    ["r", 5],
    ["o", 6],
  ]);

  const yelowMap = new Map([
    ["g", 1],
    ["b", 2],
    ["v", 3],
    ["r", 4],
    ["o", 5],
    ["y", 6],
  ]);

  const greenMap = new Map([
    ["b", 1],
    ["v", 2],
    ["r", 3],
    ["o", 4],
    ["y", 5],
    ["g", 6],
  ]);

  const blueMap = new Map([
    ["v", 1],
    ["r", 2],
    ["o", 3],
    ["y", 4],
    ["g", 5],
    ["b", 6],
  ]);
  const violetMap = new Map([
    ["r", 1],
    ["o", 2],
    ["y", 3],
    ["g", 4],
    ["b", 5],
    ["v", 6],
  ]);

  const globalMap = new Map([
    ["r", redMap],
    ["o", orangeMap],
    ["y", yelowMap],
    ["g", greenMap],
    ["b", blueMap],
    ["v", violetMap],
  ]);

  const actualMap = globalMap.get(actualP);

  return actualMap?.get(nextP) ?? 0;
}

export function part1(input: string) {
  let score: number = 0;
  let lastP: string = "r";
  for (let i = 0; i < input.length; i++) {
    const actualP = input[i];

    score += getScore(lastP, actualP ?? "1");
    lastP = actualP ?? "1";
  }

  return score;
}

export function part2(input: string) {
  const stepsMap = new Map();

  for (const letter of input) {
    stepsMap.set(letter, (stepsMap.get(letter) ?? 0) + 1);
  }

  const orderedInput: string =
    "r".repeat(stepsMap.get("r") ? stepsMap.get("r") : 0) +
    "v".repeat(stepsMap.get("v") ? stepsMap.get("v") : 0) +
    "b".repeat(stepsMap.get("b") ? stepsMap.get("b") : 0) +
    "g".repeat(stepsMap.get("g") ? stepsMap.get("g") : 0) +
    "y".repeat(stepsMap.get("y") ? stepsMap.get("y") : 0) +
    "o".repeat(stepsMap.get("o") ? stepsMap.get("o") : 0);

  return part1(orderedInput);

  // const red = stepsMap.get("r") ? 6 * stepsMap.get("r") : 0;
  // const orange = stepsMap.get("o") ? 6 * (stepsMap.get("o") - 1) : 0;
  // const yelow = stepsMap.get("y") ? 6 * (stepsMap.get("y") - 1) : 0;
  // const green = stepsMap.get("g") ? 6 * (stepsMap.get("g") - 1) : 0;
  // const blue = stepsMap.get("b") ? 6 * (stepsMap.get("b") - 1) : 0;
  // const violet = stepsMap.get("v") ? 6 * (stepsMap.get("v") - 1) : 0;

  // console.log(red, orange, yelow, green, blue, violet, stepsMap);

  // return red + 1 + orange + 1 + yelow + 1 + green + 1 + blue + 1 + violet;

  // TOO LOW??? 5663 MAY NEED TO JUST REMAKE THE STRIN BUT
}
