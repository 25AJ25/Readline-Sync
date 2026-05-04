const readlineSync = require('readline-sync');

// 1. Prompt the user for their name and greet them
const name = readlineSync.question('What is your name? ');
console.log(`Hi ${name}! Welcome to the quiz on Values, Data Types, and Operations.\n`);

// 2. Ask 5 questions and store answers in variables
// Question 1: String/Data Type
const answer1 = readlineSync.question('1. What data type is "Hello World" wrapped in quotes? ');

// Question 2: Number prompt (Requirement: at least one number prompt)
const answer2 = readlineSync.question('2. What is the numerical result of 10 % 3? ');

// Question 3: Operations
const answer3 = readlineSync.question('3. Which operator is used for exponentiation (power of) in JavaScript? ');

// Question 4: Boolean/Data Type
const answer4 = readlineSync.question('4. What data type represents a true or false value? ');

// Question 5: Values
const answer5 = readlineSync.question('5. What value does a variable have if it has been declared but not assigned? ');

// 3. Print the value of those answers back to the user
console.log('\n--- Your Quiz Results ---');
console.log(`Answer 1: ${answer1}`);
console.log(`Answer 2: ${answer2}`);
console.log(`Answer 3: ${answer3}`);
console.log(`Answer 4: ${answer4}`);
console.log(`Answer 5: ${answer5}`);

console.log('\nThanks for playing!');
