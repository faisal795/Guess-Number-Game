"use strict";

let myScore = 20;
let myHighScore = 0;
let randomNumber = Math.trunc(Math.random() * 20) + 1;
let currentScore = document.querySelector(".currentScore");
let currentHighScore = document.querySelector(".currentHighScore");
let bgColor = document.querySelector("body");
currentScore.textContent = myScore;

let guess = document.querySelector(".guess");
let questionMark = document.querySelector(".question-mark");

function checkNumberFunction(params) {
  const guessNumber = Number(document.querySelector(".guessNumber").value);

  if (!guessNumber) {
    guess.textContent = `⛔ No Number!`;
  } else {
    if (randomNumber === guessNumber) {
      guess.textContent = `🎉 Correct Number!`;
      bgColor.style.backgroundColor = `#4caf50`;
      questionMark.textContent = `${randomNumber}`;
      questionMark.style.width = `180px`;
      if (myScore > myHighScore) {
        myHighScore = myScore;
        currentHighScore.textContent = myScore;
      }
    } else {
      if (myScore > 0) {
        guess.textContent =
          randomNumber < guessNumber ? `📉 Too High!` : `📈 Too Low!`;
        bgColor.style.backgroundColor =
          randomNumber < guessNumber ? `#2196f3` : `#f44336`;
        myScore--;
        currentScore.textContent = myScore;
      } else {
        guess.textContent = `💥 You Lost Game!`;
      }
    }
  }
}

function againFunction(params) {
  guess.textContent = `🎯 Start guessing...`;
  bgColor.style.backgroundColor = "";
  questionMark.textContent = `?`;
  questionMark.style.width = `110px`;
  document.querySelector(".guessNumber").value = "";
  randomNumber = Math.trunc(Math.random() * 20) + 1;
  myScore = 20;
  currentScore.textContent = myScore;
}
