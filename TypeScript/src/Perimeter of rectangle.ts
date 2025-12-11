import * as readline from "readline-sync";

const l = readline.questionFloat("Enter length: ");
const w = readline.questionFloat("Enter width: ");

const peri = 2 * (l + w);
console.log("Perimeter =", peri);
