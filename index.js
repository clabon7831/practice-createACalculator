const readlineSync = require("readline-sync");

console.log("Calculator Program");
console.log("1. Absolute Value");
console.log("2. Power");
console.log("3. Square Root");
console.log("4. Maximum and Minimum");
console.log("5. Random Number");
console.log("6. Custom Rounding");

let choice = readlineSync.questionInt("Choose an operation 1-6: ");

if (choice === 1) {
  let number = readlineSync.questionFloat("Enter a number: ");
  console.log(`Absolute value: ${absoluteValue(number)}`);

} else if (choice === 2) {
  let base = readlineSync.questionFloat("Enter the base number: ");
  let exponent = readlineSync.questionFloat("Enter the exponent: ");
  console.log(`Result: ${power(base, exponent)}`);

} else if (choice === 3) {
  let number = readlineSync.questionFloat("Enter a number: ");
  console.log(`Square root: ${squareRoot(number)}`);

} else if (choice === 4) {
  let numbers = [3, 78, -12, 0.5, 27];
  console.log(`Numbers: ${numbers}`);
  console.log(`Maximum: ${findMaximum(numbers)}`);
  console.log(`Minimum: ${findMinimum(numbers)}`);

} else if (choice === 5) {
  let min = readlineSync.questionInt("Enter the minimum number: ");
  let max = readlineSync.questionInt("Enter the maximum number: ");
  console.log(`Random number: ${randomNumber(min, max)}`);

} else if (choice === 6) {
  let number = readlineSync.questionFloat("Enter a number: ");
  let decimalPlaces = readlineSync.questionInt("Enter decimal places: ");
  console.log(`Rounded number: ${customRound(number, decimalPlaces)}`);

} else {
  console.log("Invalid choice. Please choose a number from 1 to 6.");
}

function absoluteValue(number) {
  return Math.abs(number);
}

function power(base, exponent) {
  return Math.pow(base, exponent);
}

function squareRoot(number) {
  return Math.sqrt(number);
}

function findMaximum(numbers) {
  return Math.max(...numbers);
}

function findMinimum(numbers) {
  return Math.min(...numbers);
}

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function customRound(number, decimalPlaces) {
  return Number(number.toFixed(decimalPlaces));
}

console.log("\nRequired Tests:");
console.log(`Absolute value of -45.67: ${absoluteValue(-45.67)}`);
console.log(`5 to the power of 3: ${power(5, 3)}`);
console.log(`Square root of 144: ${squareRoot(144)}`);

let testNumbers = [3, 78, -12, 0.5, 27];

console.log(`Largest value: ${findMaximum(testNumbers)}`);
console.log(`Smallest value: ${findMinimum(testNumbers)}`);
console.log(`Random number between 1 and 50: ${randomNumber(1, 50)}`);
console.log(`23.67891 rounded to 2 decimal places: ${customRound(23.67891, 2)}`);

if (choice === 1) {
  let number = readlineSync.questionFloat("Enter a number: ");
  console.log(`Absolute value: ${absoluteValue(number)}`);

} else if (choice === 2) {
  let base = readlineSync.questionFloat("Enter the base number: ");
  let exponent = readlineSync.questionFloat("Enter the exponent: ");
  console.log(`Result: ${power(base, exponent)}`);

} else if (choice === 3) {
  let number = readlineSync.questionFloat("Enter a number: ");
  console.log(`Square root: ${squareRoot(number)}`);

} else if (choice === 4) {
  let numbers = [3, 78, -12, 0.5, 27];
  console.log(`Numbers: ${numbers}`);
  console.log(`Maximum: ${findMaximum(numbers)}`);
  console.log(`Minimum: ${findMinimum(numbers)}`);

} else if (choice === 5) {
  let min = readlineSync.questionInt("Enter the minimum number: ");
  let max = readlineSync.questionInt("Enter the maximum number: ");
  console.log(`Random number: ${randomNumber(min, max)}`);

} else if (choice === 6) {
  let number = readlineSync.questionFloat("Enter a number: ");
  let decimalPlaces = readlineSync.questionInt("Enter decimal places: ");
  console.log(`Rounded number: ${customRound(number, decimalPlaces)}`);

} else {
  console.log("Invalid choice. Please choose a number from 1 to 6.");
}