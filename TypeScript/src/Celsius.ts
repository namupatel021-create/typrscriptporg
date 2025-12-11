import * as readline from "readline-sync";

const c = readline.questionFloat("Enter Celsius: ");

const f = (c * 9 / 5) + 32;
console.log("Fahrenheit =", f);
