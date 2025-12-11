import * as readline from "readline-sync";

const d = readline.questionInt("Days: ");

console.log("Hours =", d * 24);
console.log("Minutes =", d * 24 * 60);
