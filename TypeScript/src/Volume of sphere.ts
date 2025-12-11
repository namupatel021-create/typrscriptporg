import * as readline from "readline-sync";

const r = readline.questionFloat("Radius: ");

const vol = (4 / 3) * Math.PI * r * r * r;
console.log("Volume =", vol);
