import * as readline from "readline-sync";

const y = readline.questionInt("Years: ");

const months = y * 12;
console.log("Months =", months);
