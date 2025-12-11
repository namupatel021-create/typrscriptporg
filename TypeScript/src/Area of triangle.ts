import * as readline from "readline-sync";

const b = readline.questionFloat("Enter base: ");
const h = readline.questionFloat("Enter height: ");

const area = 0.5 * b * h;
console.log("Area =", area);
