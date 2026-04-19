const readlineSync = require('readline-sync');

console.log("\n=== Values, Data Types, and Operations Quiz ===\n");

// Greeting
const userName = readlineSync.question("What is your name? ");
console.log(`Hi ${userName}, let's see how well you know JavaScript data types!\n`);

// Question 1 (string)
const q1 = readlineSync.question(
  "Q1: What data type is the value 'Hello, world!'? "
);

// Question 2 (number prompt)
const q2 = readlineSync.questionInt(
  "Q2: How many primitive data types does JavaScript have? (enter a number) "
);

// Question 3 (boolean-style)
const q3 = readlineSync.question(
  "Q3: True or false: typeof null returns 'object'. "
);

// Question 4 (open-ended)
const q4 = readlineSync.question(
  "Q4: Which keyword would you use to declare a variable that won't be reassigned? "
);

// Question 5 (open-ended with hint)
const q5 = readlineSync.question(
  "Q5: What's the value of typeof undefined? "
);

console.log("\n--- Your answers ---");
console.log(`Name: ${userName}`);
console.log(`Q1 (data type of 'Hello, world!'): ${q1}`);
console.log(`Q2 (number of primitives): ${q2}`);
console.log(`Q3 (typeof null is 'object'): ${q3}`);
console.log(`Q4 (keyword for non-reassigned variable): ${q4}`);
console.log(`Q5 (typeof undefined): ${q5}`);
console.log("\nThanks for playing!");
