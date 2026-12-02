// Hoisting: declarations are prepared before code runs.

// var is hoisted with the value undefined.
console.log(varValue); // undefined
var varValue = 10;

// let is hoisted, but cannot be used before its declaration (TDZ).
// console.log(letValue); // ReferenceError
let letValue = 20;

// const has the same TDZ; it also needs an initial value and cannot be reassigned.
// console.log(constValue); // ReferenceError
const constValue = 30;