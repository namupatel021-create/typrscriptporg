import * as readline from "readline-sync";

const sp = readline.questionFloat("Speed: ");
const t = readline.questionFloat("Time: ");

const dist = sp * t;
console.log("Distance =", dist);
