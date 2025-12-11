import * as readline from "readline-sync";

const p = readline.questionFloat("Loan amount: ");
const r = readline.questionFloat("Interest rate: ");
const n = readline.questionFloat("Months: ");

const mr = r / (12 * 100);
const emi = p * mr * Math.pow(1 + mr, n) / (Math.pow(1 + mr, n) - 1);

console.log("EMI =", emi);
