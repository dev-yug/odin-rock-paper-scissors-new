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

// Step 4: Score variables pseudocode
// 1. Declare a variable named humanScore and initialize it to 0
// 2. Declare a variable named computerScore and initialize it to 0

let humanScore = 0;
let computerScore = 0;

// Step 5: playRound pseudocode
// 1. Define a function named playRound(humanChoice, computerChoice)
// 2. Convert humanChoice to lowercase so casing does not matter
// 3. Compare humanChoice and computerChoice to find a tie, human win, or computer win
// 4. Increment humanScore or computerScore by 1 when someone wins
// 5. Log the round result to the console

function playRound(humanChoice, computerChoice) {
    const human = humanChoice.toLowerCase();
    if (human === computerChoice) {
    console.log(`It's a tie! Both chose ${human}.`);
    return;
  }

  const humanWins =
    (human === "rock" && computerChoice === "scissors") ||
    (human === "paper" && computerChoice === "rock") ||
    (human === "scissors" && computerChoice === "paper");

  if (humanWins) { // bolian --> true / false
    humanScore += 1;
    console.log(`You win! ${human} beats ${computerChoice}.`);
  } else {
    computerScore += 1;
    console.log(`You lose! ${computerChoice} beats ${human}.`);
  }
    
}

// test

const humanSelection = getHumanChoice(); // i.e "rock"
const computerSelection = getComputerChoice(); // i.e "paper"

playRound(humanSelection, computerSelection); // i.e rock, paper
console.log("Scores:", { humanScore, computerScore });