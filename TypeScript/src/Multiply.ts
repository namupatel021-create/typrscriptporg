import * as readline from "readline-sync";

const a = readline.questionFloat("Enter number 1: ");
const b = readline.questionFloat("Enter number 2: ");

const result = a * b;
console.log("Multiplication =", result);
