"use strict";

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let Highscore = 0;
// document.querySelector(".number").textContent = secretNumber;
document.querySelector(".check").addEventListener("click", function () {
  const guess = Number(document.querySelector(".guess").value);
  console.log(guess, typeof guess);
  if (!guess) {
    document.querySelector(".start").textContent = "⛔ No Number";
  } else if (guess === secretNumber) {
    document.querySelector(".start").textContent = "🎉 Correct Number";
    document.querySelector(".number").textContent = secretNumber;
    document.querySelector(".full-content").style.backgroundColor = "#60b347";
    document.querySelector("header").style.backgroundColor = "#60b347";
    document.querySelector(".number").style.width = "21.6rem";
    if (score > Highscore) {
      Highscore = score;
      document.querySelector(".high-score").textContent = Highscore;
    }
  } else if (guess !== secretNumber) {
    if (score > 1) {
      document.querySelector(".start").textContent =
        guess > secretNumber ? "📈 Too High!" : "📉 Too Low!";
      score--;
      document.querySelector(".score").textContent = score;
    } else {
      document.querySelector(".start").textContent = "🚫 You lost the game!";
      document.querySelector(".score").textContent = 0;
    }
  }

  //     else if (guess > secretNumber) {
  //     if (score > 1) {
  //       document.querySelector(".start").textContent = "📈 Too High!";
  //       score--;
  //       document.querySelector(".score").textContent = score;
  //     } else {
  //       document.querySelector(".start").textContent = "🚫 You lost the game!";
  //       document.querySelector(".score").textContent = 0;
  //     }
  //   } else if (guess < secretNumber) {
  //     if (score > 1) {
  //       document.querySelector(".start").textContent = "📉 Too Low!";
  //       score--;
  //       document.querySelector(".score").textContent = score;
  //     } else {
  //       document.querySelector(".start").textContent = "🚫 You lost the game!";
  //       document.querySelector(".score").textContent = 0;
  //     }
  //   }

  // }
});

document.querySelector(".btn-again").addEventListener("click", function () {
  score = 20;
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  document.querySelector("header").style.backgroundColor = "#222";
  document.querySelector(".full-content").style.backgroundColor = "#222";
  document.querySelector(".number").textContent = "?";
  document.querySelector(".start").textContent = "Start guessing ...";
  document.querySelector(".score").textContent = score;
  document.querySelector(".guess").value = "";
  document.querySelector(".number").style.width = "10.8rem";
});
