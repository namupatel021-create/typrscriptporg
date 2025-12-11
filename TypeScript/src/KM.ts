import * as readline from "readline-sync";

const km = readline.questionFloat("Enter KM: ");

const m = km * 1000;
console.log("Meters =", m);
