import * as readline from "readline-sync";

const l = readline.questionFloat("Enter length: ");
const w = readline.questionFloat("Enter width: ");

const area = l * w;
console.log("Area =", area);
