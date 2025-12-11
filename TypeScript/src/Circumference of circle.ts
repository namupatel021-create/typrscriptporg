import * as readline from "readline-sync";

const r = readline.questionFloat("Enter radius: ");

const c = 2 * Math.PI * r;
console.log("Circumference =", c);
