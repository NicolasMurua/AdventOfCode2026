function getResultMap(input: string) {
  const inputArray = input.split(/\r?\n/);

  const resultMap = new Map();

  for (let i = 0; i < inputArray.length; i++) {
    let actualValue = resultMap.get(inputArray[i]);
    if (actualValue === undefined) {
      resultMap.set(inputArray[i], 1);
    } else {
      actualValue++;
      resultMap.set(inputArray[i], actualValue);
    }
  }
  return resultMap;
}

export function part1(input: string) {
  const resultMap = getResultMap(input);

  const resultadoFinal: [string, number][] = [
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

  //Primera forma que lo hice, no era la mejor performance

  // const sortedEntries: [string, number][] = [...resultMap.entries()].sort(
  //   (a, b) => b[1] - a[1],
  // );

  // const finalResultPart1 =
  //   Number(sortedEntries[0]![0]) *
  //   Number(sortedEntries[1]![0]) *
  //   Number(sortedEntries[2]![0]);
  // return finalResultPart1;
}

export function part2(input: string) {
  const resultMap = getResultMap(input);

  const resultadoFinal: [string, number][] = [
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

  //No era la mejor performance

  // const sortedEntries: [string, number][] = [...resultMap.entries()].sort(
  //   (a, b) => a[1] - b[1],
  // );

  // const finalResultPart1 =
  //   Number(sortedEntries[0]![0]) *
  //   Number(sortedEntries[1]![0]) *
  //   Number(sortedEntries[2]![0]);
  // return finalResultPart1;
}
