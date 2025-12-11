import * as readline from "readline-sync";

const d = readline.questionFloat("Distance: ");
const t = readline.questionFloat("Time: ");

const speed = d / t;
console.log("Speed =", speed);
