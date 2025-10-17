// Step 1: Import readline-sync
const readlineSync = require('readline-sync');

// Step 2: Prompt user for a word or phrase
const userInput = readlineSync.question("Enter a word or phrase: ");

// Step 3: Prompt user for an index number
const index = readlineSync.questionInt("Enter an index number to find the character at that position: ");

// Step 4: Use bracket notation to access the character
if (index >= 0 && index < userInput.length) {
    const character = userInput[index];
    // Step 5: Print out the character
    console.log(`The character at index ${index} is '${character}'.`);
} else {
    console.log(`Invalid index. Please enter a number between 0 and ${userInput.length - 1}.`);
}

console.log("\nThank you for your answers. Please find your answers below for reference:");
console.log(`Phrase entered: ${userInput}`);
console.log(`Index chosen: ${index}`);
if (index >= 0 && index < userInput.length) {
    console.log(`Character at index ${index}: '${userInput[index]}'`); 
}