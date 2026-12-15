
let humanScore = 0;
let computerScore = 0;

const roundResultDiv = document.querySelector("#round-result");
const scoreDiv = document.querySelector("#score");
const winnerDiv = document.querySelector("#winner");


function updateScoreDisplay() {
    // Update the running score on the page
    scoreDiv.textContent = `You: ${humanScore} | Computer: ${computerScore}`;
}

function checkWinner() {
    // Announce the winner once someone reaches 5 points
    if (humanScore === 5) {
        winnerDiv.textContent = "Congratulations! You won the game!";
    } else if (computerScore === 5) {
        winnerDiv.textContent = "Game over! The computer won the game.";
    }
}

function getComputerChoice() {
    // Pick a random choice for the computer
    const randomNumber = Math.random();
    if (randomNumber < 1 / 3) {
        return "rock";
    }
    if (randomNumber < 2 / 3) {
        return "paper";
    }
    return "scissors";
}

function playRound(humanChoice, computerChoice) {
    if (humanScore === 5 || computerScore === 5) {
        return;
    }

    // Compare choices and update the score
    const human = humanChoice.toLowerCase();

    if (human === computerChoice) {
        roundResultDiv.textContent = `It's a tie! Both chose ${human}.`;
        return;
    }

    const humanWins =
        (human === "rock" && computerChoice === "scissors") ||
        (human === "paper" && computerChoice === "rock") ||
        (human === "scissors" && computerChoice === "paper");

    if (humanWins) {
        humanScore += 1;
        roundResultDiv.textContent = `You win! ${human} beats ${computerChoice}.`;
    } else {
        computerScore += 1;
        roundResultDiv.textContent = `You lose! ${computerChoice} beats ${human}.`;
    }

    updateScoreDisplay();
    checkWinner();
}

const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");

rockBtn.addEventListener("click", () => {
    // Play a round when rock is clicked
    const computerSelection = getComputerChoice();
    playRound("rock", computerSelection);
});

paperBtn.addEventListener("click", () => {
    // Play a round when paper is clicked
    const computerSelection = getComputerChoice();
    playRound("paper", computerSelection);
});

scissorsBtn.addEventListener("click", () => {
    // Play a round when scissors is clicked
    const computerSelection = getComputerChoice();
    playRound("scissors", computerSelection);
});
