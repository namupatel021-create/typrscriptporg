import * as readline from "readline-sync";

const n = readline.questionFloat("Enter number: ");

const cube = n * n * n;
console.log("Cube =", cube);
