import { readFileSync } from "node:fs";

type IdCounts = Map<number, number>;

function main() {
  const input = readFileSync("./input.txt", "utf-8");

  const count: IdCounts = countInputIds(input);
  // console.log(count);

  const mostCommonIds: number[] = findMostCommonIds(count, 3);
  // console.log(mostCommonIds);

  const answer: number = product(mostCommonIds);
  console.log(answer);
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

function findMostCommonIds(count: IdCounts, n: number): number[] {
  // Map zu Array
  const entries: [number, number][] = [...count.entries()];

  // Nach Häufigkeit absteigend sortieren
  entries.sort(([, countA], [, countB]) => countB - countA);
  // console.log(entries);

  const mostCommonIds: number[] = [];

  for (let i = 0; i < n; i++) {
    mostCommonIds.push(entries[i][0]);
  }

  return mostCommonIds;
}

function product(numbers: number[]): number {
  return numbers.reduce((accumulator, current) => accumulator * current, 1);
}

main();
