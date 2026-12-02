import { readFileSync } from "node:fs";

const waypoints: string = "roygbv";
const order: string = "rvbgyo"; // Reihenfolge, in der der Roboter am weitesten läuft

function main() {
  const input = readFileSync("./day02/input.txt", "utf-8").trim();

  //* First Level
  const distanceFirstLevel = calcDistance(input);
  console.log(distanceFirstLevel);

  //* Test
  //   console.log(calcDistance("obbvb"), "Erwartet: 16");
  //   console.log(calcDistance("roygbv"), "Erwartet: 11");
  //   console.log(calcDistance("vbgyor"), "Erwartet: 30");
  //   console.log(calcDistance("vvvvvv"), "Erwartet: 35");

  //* Second Level
  const rearrangedInput = rearrangeInput(input);
  //   console.log(rearrangedInput);

  const distanceSecondLevel = calcDistance(rearrangedInput);
  console.log(distanceSecondLevel);
}

function calcDistance(program: string): number {
  let pos: number = 1; // muss mit 1 beginnen, verstehe nicht ganz wieso
  const waypointsLen = waypoints.length;

  for (let index = 0; index < program.length; index++) {
    const color = program[index];

    while (waypoints[pos % waypointsLen] !== color) {
      pos++;
      //   console.log(pos, color);
    }
    pos++;
  }

  pos--; // sonst immer eins zu viel
  return pos;
}

/**
 * Sortiert die Buchstaben nach dieser Reihenfolge: r v b g y o
 * @param input
 */
function rearrangeInput(input: string): string {
  const sorted: string = input
    .split("")
    .sort((a, b) => {
      return order.indexOf(a) - order.indexOf(b);
    })
    .join("");

  return sorted;
}

main();
