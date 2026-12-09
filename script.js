// Write the code so that getComputerChoice will randomly return one of the following string values: “rock”, “paper” or “scissors”.
// Hint: The Math.random method returns a random number that’s greater than or equal to 0 and less than 1. Think about how you can use this to conditionally return one of the multiple choices.
// Note: Some learners might think that arrays are necessary for this problem, but they aren’t. If you’re unfamiliar with arrays, don’t worry - they’ll be covered later in the curriculum.

function getComputerChoice() {
    const randomNumber = Math.random(); // returns a float between 0-0.999
    if (randomNumber < 1 / 3) {
        return "rock";
    }
    else if (randomNumber < 2 / 3) {
        return "paper";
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

// Step 6: playGame pseudocode
// 1. Define a function named playGame()
// 2. Declare humanScore and computerScore as 0 inside playGame
// 3. Define playRound(humanChoice, computerChoice) inside playGame and update scores
// 4. Run 5 rounds, getting fresh human and computer choices each round
// 5. Compare final scores and log the overall winner or a tie

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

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

        if (humanWins) { // boolean --> true / false
            humanScore += 1;
            console.log(`You win! ${human} beats ${computerChoice}.`);
        } else {
            computerScore += 1;
            console.log(`You lose! ${computerChoice} beats ${human}.`);
        }
    }

    for (let round = 1; round <= 5; round += 1) {
        console.log(`--- Round ${round} ---`);
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    console.log(`Final Score -> You: ${humanScore} | Computer: ${computerScore}`);

    if (humanScore > computerScore) {
        console.log("Congratulations! You won the game!");
    } else if (computerScore > humanScore) {
        console.log("Game over! The computer won the game.");
    } else {
        console.log("The game ended in a tie!");
    }
}

playGame();