export function part1(input: string) {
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

  const sortedEntries: [string, number][] = [...resultMap.entries()].sort(
    (a, b) => b[1] - a[1],
  );

  const finalResultPart1 =
    Number(sortedEntries[0]![0]) *
    Number(sortedEntries[1]![0]) *
    Number(sortedEntries[2]![0]);
  return finalResultPart1;
}

export function part2(input: string) {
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

  const sortedEntries: [string, number][] = [...resultMap.entries()].sort(
    (a, b) => a[1] - b[1],
  );

  const finalResultPart1 =
    Number(sortedEntries[0]![0]) *
    Number(sortedEntries[1]![0]) *
    Number(sortedEntries[2]![0]);
  return finalResultPart1;
}
