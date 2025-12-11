import * as readline from "readline-sync";

const r = readline.questionFloat("Radius: ");
const h = readline.questionFloat("Height: ");

const vol = Math.PI * r * r * h;
console.log("Volume =", vol);
