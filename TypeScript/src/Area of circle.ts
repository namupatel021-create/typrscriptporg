import * as readline from "readline-sync";

const r = readline.questionFloat("Enter radius: ");

const area = Math.PI * r * r;
console.log("Area =", area);
