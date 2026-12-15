
let humanScore = 0;
let computerScore = 0;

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
    // Compare choices and update the score
    const human = humanChoice.toLowerCase();

    if (human === computerChoice) {
        console.log(`It's a tie! Both chose ${human}.`);
        return;
    }

    const humanWins =
        (human === "rock" && computerChoice === "scissors") ||
        (human === "paper" && computerChoice === "rock") ||
        (human === "scissors" && computerChoice === "paper");

    if (humanWins) {
        humanScore += 1;
        console.log(`You win! ${human} beats ${computerChoice}.`);
    } else {
        computerScore += 1;
        console.log(`You lose! ${computerChoice} beats ${human}.`);
    }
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
