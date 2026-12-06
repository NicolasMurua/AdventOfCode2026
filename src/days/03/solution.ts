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
      }
    }
  }
  return count;
}

//Part 2 solution is not the best performant because Im using the part1 to solve part2. Just need to merge all into part 2 to be the best performant one.

export function part2(input: string) {
  const inputMatrix = input.split(/\r?\n/);

  let rotatedCount = 0;

  for (let a = 0; a < inputMatrix.length; a++) {
    for (let b = 0; b < inputMatrix[a].length; b++) {
      if (inputMatrix[a][b] === "#") {
        for (let c = a + 1; c < inputMatrix.length; c++) {
          for (let d = b + 1; d < inputMatrix[c].length; d++) {
            if (inputMatrix[c][d] === "#") {
              const x = c - a;
              const y = d - b;
              const n = c + y;
              const m = d - x;
              const o = b - x;
              const p = a + y;

              if (inputMatrix[n]?.[m] === "#" && inputMatrix[p]?.[o] === "#") {
                rotatedCount++;
              }
            }
          }
        }
      }
    }
  }

  const straightCount = part1(input);

  return rotatedCount + straightCount;
}
