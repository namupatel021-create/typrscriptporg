import * as readline from "readline-sync";

const d = readline.questionFloat("Distance: ");
const s = readline.questionFloat("Speed: ");

const t = d / s;
console.log("Time =", t);
