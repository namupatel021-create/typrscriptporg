import * as readline from "readline-sync";

const h = readline.questionFloat("Enter hours: ");

console.log("Minutes =", h * 60);
console.log("Seconds =", h * 3600);
