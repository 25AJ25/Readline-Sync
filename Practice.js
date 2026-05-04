const input = require('readline-sync');

let userString = input.question("Enter a word or phrase: ");
let indexInput = input.question("Enter an index number: ");

// Convert the input string into a real number
let index = Number(indexInput);

// Check if the index is valid
if (index >= 0 && index < userString.length) {
    let character = userString[index];
    console.log(`The character at index ${index} is: ${character}`);
} else {
    // This runs if the number is too high or negative
    console.log("Error: That index is out of bounds!");
    console.log(`Please enter a number between 0 and ${userString.length - 1}.`);
}
