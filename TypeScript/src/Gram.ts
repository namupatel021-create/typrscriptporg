import * as readline from "readline-sync";

const g = readline.questionFloat("Enter grams: ");

const kg = g / 1000;
console.log("Kilograms =", kg);
