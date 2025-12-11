import * as readline from "readline-sync";

const price = readline.questionFloat("Price: ");
const dis = readline.questionFloat("Discount %: ");

const discountAmount = (price * dis) / 100;
console.log("Discount Amount =", discountAmount);
