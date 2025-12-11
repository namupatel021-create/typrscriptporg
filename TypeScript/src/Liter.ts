import * as readline from "readline-sync";

const l = readline.questionFloat("Enter liters: ");

const ml = l * 1000;
console.log("Milliliters =", ml);
