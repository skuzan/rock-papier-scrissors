const choices = ["rock", "paper", "scissors"];
const choiceNames = {
  rock: "🪨 Rock",
  paper: "📄 Paper",
  scissors: "✂️ Scissors",
};

const rules = {
  rock: "scissors",
  paper: "rock",
  scissors: "paper",
};

let userScore = 0;
let computerScore = 0;
let remainingRounds = 10;
let gameActive = true;

const userScoreElement = document.getElementById("userScore");
const computerScoreElement = document.getElementById("computerScore");
const remainingRoundsElement = document.getElementById("remainingRounds");

const choiceButtons = document.querySelectorAll(".choice-btn");

const resultCard = document.getElementById("resultCard");
const playerChoiceElement = document.getElementById("playerChoice");
const computerChoiceElement = document.getElementById("computerChoice");
const roundResultElement = document.getElementById("roundResult");
const finalResultElement = document.getElementById("finalResult");
const gameOverSection = document.getElementById("gameOverSection");
const newGameButton = document.getElementById("newGameBtn");

// Event Listener

choiceButtons.forEach((button) => {
  button.addEventListener("click", handleUserChoice);
});

newGameButton.addEventListener("click", startNewGame);

// Fonksiyonlar

function handleUserChoice(event) {
  if (!gameActive) return;
  const userChoice = event.target.dataset.choice;
  const computerChoice = getComputerChoice();
  const result = playRound(userChoice, computerChoice);
  showRoundResult(userChoice, computerChoice, result);
  updateScore(result);
  checkGameEnd();
}

//------------------------

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

//------------------------
function playRound(userChoice, computerChoice) {
  if (userChoice === computerChoice) {
    return "tie";
  }

  if (rules[userChoice] === computerChoice) {
    return "user";
  }

  return "computer";
}

//------------------------
function showRoundResult(userChoice, computerChoice, result) {
  playerChoiceElement.textContent = `You : ${choiceNames[userChoice]}`;
  computerChoiceElement.textContent = `Computer : ${choiceNames[computerChoice]}`;

  let message = "";
  let className = "";

  if (result === "user") {
    message = "✅ You win this round!";
    className = "text-success";
  } else if (result === "computer") {
    message = "❌ Computer wins this round!";
    className = "text-danger";
  } else {
    message = "🤝 It's a draw!";
    className = "text-warning";
  }

  roundResultElement.textContent = message;
  roundResultElement.className = `mb-3 ${className}`;
  resultCard.style.display = "block";
}

//------------------------
function updateScore(result) {
  remainingRounds--;
  if (result === "user") {
    userScore++;
  } else if (result === "computer") {
    computerScore++;
  }
  updateScoreDisplay();
}

//------------------------
function updateScoreDisplay() {
  userScoreElement.textContent = userScore;
  computerScoreElement.textContent = computerScore;
  remainingRoundsElement.textContent = remainingRounds;
}

//------------------------

function checkGameEnd() {
  if (remainingRounds <= 0) {
    endGame();
  }
}

//------------------------

function endGame() {
  gameActive = false;
  let finalMessage = "";
  let messageClass = "";

  if (userScore > computerScore) {
    finalMessage = "🏆 Congratulations, You Win!";
    messageClass = "text-success winner";
  } else if (computerScore > userScore) {
    finalMessage = "😢 Computer Wins!";
    messageClass = "text-danger";
  } else {
    finalMessage = "🤝 It's a Tie!";
    messageClass = "text-warning";
  }

  finalResultElement.textContent = finalMessage;
  finalResultElement.className = `mb-3 ${messageClass}`;
  gameOverSection.style.display = "block";

  choiceButtons.forEach((button) => {
    button.disable = true;
  });
}

//------------------------

function startNewGame() {
  userScore = 0;
  computerScore = 0;
  remainingRounds = 0;
  gameActive = true;

  updateScoreDisplay();
  resultCard.style.display = "none";

  choiceButtons.forEach((button) => {
    button.disable = false;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateScoreDisplay();
});
