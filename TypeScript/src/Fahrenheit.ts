import * as readline from "readline-sync";

const f = readline.questionFloat("Enter Fahrenheit: ");

const c = (f - 32) * 5 / 9;
console.log("Celsius =", c);
