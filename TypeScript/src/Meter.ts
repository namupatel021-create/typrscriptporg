import * as readline from "readline-sync";

const m = readline.questionFloat("Enter Meter: ");

const cm = m * 100;
console.log("Centimeters =", cm);
