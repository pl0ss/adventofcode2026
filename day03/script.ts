import { readFileSync } from "node:fs";

const TREE: string = "#";

function main() {
  const input: string = readFileSync("./day03/input.txt", "utf-8").trim();

  //* First Level
  const trees: number[][] = getTreePositions(input);
  //   console.log({ trees });

  const count = countSquares(trees);
  console.log({ count });

  //* Second Level
  // TODO
}

function getTreePositions(input: string): number[][] {
  const trees: number[][] = [];

  const rows: string[] = input.split("\n");

  for (let y = 0; y < rows.length; y++) {
    const row: string = rows[y];
    for (let x = 0; x < row.length; x++) {
      if (row[x] === TREE) {
        if (trees[y] === undefined) {
          trees[y] = [];
        }
        trees[y].push(x);
      }
    }
  }

  return trees;
}

/**
 * Prüft jeden Tree, ob diese Teil eines Squares ist
 * @param trees
 * @returns
 */
function countSquares(trees: number[][]): number {
  let count: number = 0;

  for (let y = 0; y < trees.length; y++) {
    if (trees[y] !== undefined) {
      const row: number[] = trees[y];
      for (let rowIndex = 0; rowIndex < row.length; rowIndex++) {
        count += countSquaresForTree(trees, rowIndex, y);
      }
    }
  }

  return count;
}

/**
 * Prüft einen bestimmten Tree, ob er Teil von Squares ist
 * @param trees
 * @param rowIndex_
 * @param y_
 */
function countSquaresForTree(
  trees: number[][],
  rowIndex_: number,
  yOben: number,
): number {
  let count = 0;

  const rowOben: number[] = trees[yOben];
  const xLinks = rowOben[rowIndex_];

  // diesen Tree mit jedem weiteren bis zum zeilenende ins verhältnis setzen
  for (let rowIndex = rowIndex_ + 1; rowIndex < rowOben.length; rowIndex++) {
    const xRechts = rowOben[rowIndex];
    const distance = xRechts - xLinks; // -1, wenn man wissen will, wie viele Punkte dazwischen liegen

    //* Prüfen, ob zwei Bäum, mit denselben x Koordinaten mit der selben distance nach unten existieren
    const rowUnten = trees[yOben + distance];
    // console.log(
    //   `rowUnten[${yOben + distance}] = ${JSON.stringify(rowUnten)}`,
    // );

    if (
      rowUnten !== undefined &&
      rowUnten.includes(xLinks) &&
      rowUnten.includes(xRechts)
    ) {
      count++;
    }
  }

  return count;
}

main();
