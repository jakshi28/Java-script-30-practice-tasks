let firstNumber = 100;
let secondNumber = 200;

let temporaryNumber = firstNumber;
firstNumber = secondNumber;
secondNumber = temporaryNumber;

console.log("firstNumber:", firstNumber);
console.log("secondNumber:", secondNumber);