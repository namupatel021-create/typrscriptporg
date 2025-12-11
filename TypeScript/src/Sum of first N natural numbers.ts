import * as readline from "readline-sync";

const n = readline.questionInt("Enter N: ");

const sum = n * (n + 1) / 2;
console.log("Sum =", sum);
