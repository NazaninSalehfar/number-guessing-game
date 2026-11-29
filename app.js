const guessInput = document.getElementById("guess-input");
const guessButton = document.getElementById("guess-button");
const messageEl = document.getElementById("message");
const attemptsLeftEl = document.getElementById("attempts-left");
const lastGuessEl = document.getElementById("last-guess");
const secretEl = document.getElementById("secret-display");
const restartButton = document.getElementById("restart-button");
const historyListEl = document.getElementById("history-list");

const MAX_ATTEMPTS = 10;
const START_MESSAGE = "Make your first guess!";

function getRandomNumber() {
  return Math.floor(Math.random() * 100) + 1;
}

let secretNumber = getRandomNumber();
let attemptsLeft = MAX_ATTEMPTS;
let gameOver = false;
let guesses = [];

function renderHistory() {
  historyListEl.textContent = "";
  guesses.forEach((value) => {
    const item = document.createElement("li");
    item.textContent = value;
    historyListEl.appendChild(item);
  });
}

function endGame(text, won) {
  gameOver = true;
  messageEl.textContent = text;
  messageEl.className = won ? "win" : "lose";
  secretEl.textContent = secretNumber;
  restartButton.hidden = false;
}

guessButton.addEventListener("click", () => {
  if (gameOver) return;

  const guess = Number(guessInput.value);
  if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
    messageEl.textContent = "Please enter a whole number between 1 and 100.";
    messageEl.className = "error";
    return;
  }

  attemptsLeft--;
  attemptsLeftEl.textContent = attemptsLeft;
  lastGuessEl.textContent = guess;
  guesses.push(guess);
  renderHistory();

  if (guess === secretNumber) {
    endGame(`You win! The number was ${secretNumber}.`, true);
    return;
  }

  if (attemptsLeft === 0) {
    endGame(`Game over! The number was ${secretNumber}.`, false);
    return;
  }

  messageEl.className = "";
  messageEl.textContent =
    guess < secretNumber
      ? "Too low! Try a higher number."
      : "Too high! Try a lower number.";
  guessInput.value = "";
  guessInput.focus();
});

guessInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") guessButton.click();
});

restartButton.addEventListener("click", () => {
  secretNumber = getRandomNumber();
  attemptsLeft = MAX_ATTEMPTS;
  gameOver = false;
  guesses = [];
  renderHistory();
  attemptsLeftEl.textContent = attemptsLeft;
  lastGuessEl.textContent = "?";
  secretEl.textContent = "?";
  messageEl.className = "";
  messageEl.textContent = START_MESSAGE;
  guessInput.value = "";
  restartButton.hidden = true;
  guessInput.focus();
});
