import * as readline from "readline-sync";

const w = readline.questionFloat("Weight (kg): ");
const h = readline.questionFloat("Height (m): ");

const bmi = w / (h * h);
console.log("BMI =", bmi);
