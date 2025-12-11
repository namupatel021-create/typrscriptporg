import * as readline from "readline-sync";

const a = readline.questionFloat("A: ");
const b = readline.questionFloat("B: ");

const sumSq = a * a + b * b;
console.log("Sum of squares =", sumSq);
