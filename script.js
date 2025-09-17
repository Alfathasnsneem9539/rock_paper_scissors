let wins = 0;
let losses = 0;
let draws = 0;

function playGame(userChoice) {
  const choices = ["rock", "paper", "scissors"];
  const computerChoice = choices[Math.floor(Math.random() * choices.length)];

  // Show computer's choice
  document.getElementById("computer-choice").textContent = `Computer chose: ${computerChoice}`;

  let result = "";

  if (userChoice === computerChoice) {
    result = `🤝 Both chose ${userChoice}. It's a Draw!`;
    draws++;
  } else if (
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "scissors" && computerChoice === "paper") ||
    (userChoice === "paper" && computerChoice === "rock")
  ) {
    result = `🎉 You Win! ${userChoice} beats ${computerChoice}`;
    wins++;
  } else {
    result = `😢 You Lose! ${computerChoice} beats ${userChoice}`;
    losses++;
  }

  document.getElementById("result").textContent = result;
  document.getElementById("wins").textContent = wins;
  document.getElementById("losses").textContent = losses;
  document.getElementById("draws").textContent = draws;
}

function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  document.getElementById("wins").textContent = wins;
  document.getElementById("losses").textContent = losses;
  document.getElementById("draws").textContent = draws;
  document.getElementById("result").textContent = "Make your choice!";
  document.getElementById("computer-choice").textContent = "Computer hasn't chosen yet.";
}
