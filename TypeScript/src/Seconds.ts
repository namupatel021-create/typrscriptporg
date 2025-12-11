import * as readline from "readline-sync";

const s = readline.questionFloat("Seconds: ");

console.log("Minutes =", s / 60);
console.log("Hours =", s / 3600);
