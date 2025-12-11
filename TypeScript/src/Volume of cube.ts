import * as readline from "readline-sync";

const a = readline.questionFloat("Side: ");

const vol = a * a * a;
console.log("Volume =", vol);
