export function part1(input: string) {
  const inputMatrix = input.split(/\r?\n/);
  let count = 0;
  for (let i = 0; i < inputMatrix.length; i++) {
    const row = inputMatrix[i];
    for (let j = 0; j < inputMatrix.length; j++) {
      const col = inputMatrix[i][j];

      for (let g = i + 1; g < inputMatrix.length; g++) {
        const nextRow = inputMatrix[g][j];
        if (
          col === "#" &&
          nextRow === "#" &&
          inputMatrix[i][j + (g - i)] === "#" &&
          inputMatrix[g][j + (g - i)] === "#"
        ) {
          count++;
        }

        // console.log(
        //   "row",
        //   row,
        //   "/col" + i + j,
        //   col,
        //   "/nextRow" + g + j,
        //   inputMatrix[g],
        //   nextRow,
        //   inputMatrix[g][j + g] + g + g,
        //   inputMatrix[i][j + g] + i + (j + g),
        // );
      }
    }
  }
  return count;
}

export function part2(input: string) {
  const inputMatrix = input.split(/\r?\n/);
  return "not yet";
}
