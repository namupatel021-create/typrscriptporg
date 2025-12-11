import * as readline from "readline-sync";

const d = readline.questionFloat("Decimal: ");

const pct = d * 100;
console.log("Percentage =", pct);
