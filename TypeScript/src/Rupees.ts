import * as readline from "readline-sync";

const rs = readline.questionFloat("Enter Rupees: ");

const usd = rs / 83;
console.log("USD =", usd);
