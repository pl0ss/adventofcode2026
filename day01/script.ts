import { readFileSync } from "node:fs";

type IdCounts = Map<number, number>;
type Frequency = "most" | "least";

function main() {
  const input = readFileSync("./day01/input.txt", "utf-8");

  const idCounts: IdCounts = countInputIds(input);
  // console.log(idCounts);

  //* First Level
  const mostCommonIds: number[] = findIdsByFrequency(idCounts, 3, "most");
  // console.log(mostCommonIds);

  const mostCommonIdsProduct: number = product(mostCommonIds);
  console.log(mostCommonIdsProduct);

  //* Second Level
  const leastCommonIds: number[] = findIdsByFrequency(idCounts, 3, "least");
  // console.log(leastCommonIds);

  const leastCommonIdsProduct: number = product(leastCommonIds);
  console.log(leastCommonIdsProduct);
}

function countInputIds(input: string): IdCounts {
  const idCounts: IdCounts = new Map();

  for (const line of input.split("\n")) {
    const trimmedLine = line.trim();
    if (trimmedLine === "") continue;

    const id: number = Number(trimmedLine);
    if (Number.isNaN(id)) continue;

    idCounts.set(id, (idCounts.get(id) ?? 0) + 1);
  }

  return idCounts;
}

function findIdsByFrequency(
  idCounts: IdCounts,
  n: number,
  frequency: Frequency,
): number[] {
  // Map zu Array
  const entries: [number, number][] = [...idCounts.entries()];

  // Nach Häufigkeit sortieren (most: absteigend, least: aufsteigend)
  entries.sort(([, countA], [, countB]) =>
    frequency === "most" ? countB - countA : countA - countB,
  );
  // console.log(entries);

  // Die ersten n Einträge nehmen und nur die IDs behalten
  return entries.slice(0, n).map(([id]) => id);
}

function product(numbers: number[]): number {
  return numbers.reduce((accumulator, current) => accumulator * current, 1);
}

main();
