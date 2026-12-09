// Write the code so that getComputerChoice will randomly return one of the following string values: “rock”, “paper” or “scissors”.
// Hint: The Math.random method returns a random number that’s greater than or equal to 0 and less than 1. Think about how you can use this to conditionally return one of the multiple choices.
// Note: Some learners might think that arrays are necessary for this problem, but they aren’t. If you’re unfamiliar with arrays, don’t worry - they’ll be covered later in the curriculum.

function getComputerChoice() {
    const randomNumber = Math.random(); // returns a float between 0-0.999
    if (randomNumber < 1 / 3) {
        return "rock";
    }    
    else if (randomNumber < 2 / 3) {
        return "paper"
    }
    else {
        return "scissors";
    }
}

// Step 3: getHumanChoice pseudocode
// 1. Create a function named getHumanChoice
// 2. Ask the user to choose rock, paper, or scissors using prompt()
// 3. Store the user's input in a variable
// 4. Return the variable
function getHumanChoice() {
    const choice = prompt("Choose rock, paper, or scissors:");
    return choice;
}
console.log(getHumanChoice());

// Step 4: Score variables pseudocode
// 1. Declare a variable named humanScore and initialize it to 0
// 2. Declare a variable named computerScore and initialize it to 0

let humanScore = 0;
let computerScore = 0;