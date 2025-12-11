import * as readline from "readline-sync";

const p = readline.questionFloat("Percentage: ");

const dec = p / 100;
console.log("Decimal =", dec);
