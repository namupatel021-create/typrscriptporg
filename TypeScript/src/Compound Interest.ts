import * as readline from "readline-sync";

const p = readline.questionFloat("Enter principal: ");
const r = readline.questionFloat("Enter rate: ");
const t = readline.questionFloat("Enter time: ");

const ci = p * (Math.pow(1 + r / 100, t) - 1);
console.log("Compound Interest =", ci);
