function getResultMap(input: string): Map<string, number> {
  const inputArray = input.split(/\r?\n/);

  const resultMap = new Map<string, number>();

  for (const key of inputArray) {
    if (resultMap.has(key)) {
      resultMap.set(key, (resultMap.get(key) ?? 0) + 1);
    } else {
      resultMap.set(key, 1);
    }
  }
  return resultMap;
}

export function part1(input: string) {
  const resultMap = getResultMap(input);

  const resultadoFinal: [[string, number], [string, number], [string, number]] =
    [
      ["0", 0],
      ["0", 0],
      ["0", 0],
    ];

  for (const i of resultMap) {
    if (i[1] > resultadoFinal[0]![1]) {
      resultadoFinal[2] = resultadoFinal[1];
      resultadoFinal[1] = resultadoFinal[0];
      resultadoFinal[0] = i;
    } else if (i[1] > resultadoFinal[1]![1]) {
      resultadoFinal[2] = resultadoFinal[1];
      resultadoFinal[1] = i;
    } else if (i[1] > resultadoFinal[2]![1]) {
      resultadoFinal[2] = i;
    }
  }

  return (
    Number(resultadoFinal[0][0]) *
    Number(resultadoFinal[1][0]) *
    Number(resultadoFinal[2][0])
  );
}

export function part2(input: string) {
  const resultMap = getResultMap(input);

  const resultadoFinal: [[string, number], [string, number], [string, number]] =
    [
      ["0", Infinity],
      ["0", Infinity],
      ["0", Infinity],
    ];

  for (const i of resultMap) {
    if (i[1] < resultadoFinal[0]![1]) {
      resultadoFinal[2] = resultadoFinal[1];
      resultadoFinal[1] = resultadoFinal[0];
      resultadoFinal[0] = i;
    } else if (i[1] < resultadoFinal[1]![1]) {
      resultadoFinal[2] = resultadoFinal[1];
      resultadoFinal[1] = i;
    } else if (i[1] < resultadoFinal[2]![1]) {
      resultadoFinal[2] = i;
    }
  }

  return (
    Number(resultadoFinal[0][0]) *
    Number(resultadoFinal[1][0]) *
    Number(resultadoFinal[2][0])
  );
}
