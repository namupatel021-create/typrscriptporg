import * as readline from "readline-sync";

const a = readline.questionFloat("A: ");
const b = readline.questionFloat("B: ");
const c = readline.questionFloat("C: ");

const avg = (a + b + c) / 3;
console.log("Average =", avg);
