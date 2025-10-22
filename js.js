// js.js
const choiceButtons = document.querySelectorAll(".choice-btn");
const userScoreDisplay = document.getElementById("userScore");
const computerScoreDisplay = document.getElementById("computerScore");
const remainingRoundsDisplay = document.getElementById("remainingRounds");
const resultCard = document.getElementById("resultCard");
const playerChoiceText = document.getElementById("playerChoice");
const computerChoiceText = document.getElementById("computerChoice");
const roundResultText = document.getElementById("roundResult");
const finalResultText = document.getElementById("finalResult");
const gameOverSection = document.getElementById("gameOverSection");
const newGameBtn = document.getElementById("newGameBtn");

let userScore = 0;
let computerScore = 0;
let roundsLeft = 10;

// Bilgisayarın rastgele seçimi
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

// Her tıklamada oyun başlasın
choiceButtons.forEach(button => {
  button.addEventListener("click", () => {
    if (roundsLeft <= 0) return;

    const playerChoice = button.dataset.choice;
    const computerChoice = getComputerChoice();
    playRound(playerChoice, computerChoice);
  });
});

function playRound(player, computer) {
  let result = "";

  if (player === computer) {
    result = "🤝 It's a draw!";
  } else if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    result = "✅ You win this round!";
    userScore++;
  } else {
    result = "❌ Computer wins this round!";
    computerScore++;
  }

  roundsLeft--;

  // Skorları güncelle
  userScoreDisplay.textContent = userScore;
  computerScoreDisplay.textContent = computerScore;
  remainingRoundsDisplay.textContent = roundsLeft;

  // Sonuçları göster
  playerChoiceText.textContent = `🧍‍♀️ You chose: ${player}`;
  computerChoiceText.textContent = `💻 Computer chose: ${computer}`;
  roundResultText.textContent = result;
  resultCard.style.display = "block";

  // Kazanan animasyonu
  roundResultText.classList.add("winner");
  setTimeout(() => roundResultText.classList.remove("winner"), 500);

  // Oyun bitti mi?
  if (roundsLeft === 0) endGame();
}

function endGame() {
  gameOverSection.style.display = "block";

  if (userScore > computerScore) {
    finalResultText.textContent = "🏆 Congratulations, You Win!";
    finalResultText.classList.add("text-success");
  } else if (userScore < computerScore) {
    finalResultText.textContent = "😢 Computer Wins!";
    finalResultText.classList.add("text-danger");
  } else {
    finalResultText.textContent = "🤝 It's a Tie!";
    finalResultText.classList.add("text-warning");
  }
}

// Yeni oyun
newGameBtn.addEventListener("click", () => {
  userScore = 0;
  computerScore = 0;
  roundsLeft = 10;

  userScoreDisplay.textContent = 0;
  computerScoreDisplay.textContent = 0;
  remainingRoundsDisplay.textContent = 10;
  resultCard.style.display = "none";
  gameOverSection.style.display = "none";
  finalResultText.className = "";
});