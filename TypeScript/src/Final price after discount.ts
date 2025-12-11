import * as readline from "readline-sync";

const price = readline.questionFloat("Price: ");
const dis = readline.questionFloat("Discount %: ");

const final = price - ((price * dis) / 100);
console.log("Final Price =", final);
