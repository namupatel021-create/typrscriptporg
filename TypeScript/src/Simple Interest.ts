import * as readline from "readline-sync";

const p = readline.questionFloat("Enter principal: ");
const r = readline.questionFloat("Enter rate: ");
const t = readline.questionFloat("Enter time: ");

const si = (p * r * t) / 100;
console.log("Simple Interest =", si);
