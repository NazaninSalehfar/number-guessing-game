# Number Guessing Game

A browser game where you try to guess a secret number between 1 and 100 in 10 attempts. After every guess you get a hint telling you whether your number is too high or too low.

**[Play it live](https://nazaninsalehfar.github.io/number-guessing-game/)**

![Number Guessing Game screenshot](./screenshots/game.png)

## Features

- Random secret number from 1 to 100 on every round
- 10 attempts, with a live counter of attempts left
- "Too high" / "Too low" hints after each guess
- Input validation: only whole numbers between 1 and 100 are accepted, and invalid input does not use up an attempt
- List of all your guesses in the current round
- The secret number is revealed when the game ends
- Play Again button to start a new round
- Press Enter to submit a guess

## Built with

- HTML
- CSS
- JavaScript (no libraries or frameworks)

## What I learned

- Selecting and updating page elements with the DOM
- Handling events with `addEventListener`
- Keeping game state in variables (`let` for values that change, `const` for fixed ones)
- Planning the order of conditions: check if the game is over, validate the input, use an attempt, check the guess, then check if attempts ran out
- Storing guesses in an array and rendering them as a list
- Building a responsive layout with CSS Flexbox and Grid

## Run it locally

1. Clone the repository
   ```
   git clone https://github.com/NazaninSalehfar/number-guessing-game.git
   ```
2. Open `index.html` in your browser