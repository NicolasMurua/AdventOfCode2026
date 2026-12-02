import { readFileSync } from "node:fs";

//Guardar el valor ingresado
const dayNum = Number(process.argv[2]);

if (!Number.isInteger(dayNum) || dayNum < 1 || dayNum > 12) {
  console.log("Number between 1 and 12.");
  process.exit(1);
}

//El valor ingresado ya es correcto
const day = String(dayNum).padStart(2, "0");

//importar las funciones
const { part1, part2 } = await import(`./days/${day}/solution.ts`);

//mandar el input.txt como argumento de las funciones.
const input = readFileSync(
  new URL(`./days/${day}/input.txt`, import.meta.url),
  "utf8",
).trimEnd();

console.log("RESULTADOS:");

console.log("Parte 1:", part1(input));

console.log("Parte 2:", part2(input));
