let choices = document.querySelectorAll(".option");
let userVal = document.getElementById("your-score");
let compVal = document.getElementById("comp-score");
let drawVal = document.getElementById("draw-score");
let result = document.querySelector(".result p");
let resultDiv = document.querySelector(".result");

let userScore = 0;
let compScore = 0;
let drawScore = 0;

function updateScore() {
  userVal.querySelector("h3").textContent = userScore;
  compVal.querySelector("h3").textContent = compScore;
  drawVal.querySelector("h3").textContent = drawScore;
}

function generateChoice() {
  const options = ["stone", "paper", "scissor"];
  let choiceIdx = Math.floor(Math.random() * 3);
  return options[choiceIdx];
}

function playGame(userChoice) {
  let compChoice = generateChoice();
  let massage = "";
  let bgColor = "";
  if (userChoice === "stone" && compChoice === "scissor") {
    userScore++;
    massage = "You won! Computer selected scissor";
    bgColor = "green";
  } else if (userChoice === "stone" && compChoice === "paper") {
    compScore++;
    massage = "You lose! Computer selected paper";
    bgColor = "red";
  } else if (userChoice === "stone" && compChoice === "stone") {
    drawScore++;
    massage = "match draw! Computer selected stone";
    bgColor = "black";
  } else if (userChoice === "paper" && compChoice === "scissor") {
    compScore++;
    massage = "You lose! Computer selected scissor";
    bgColor = "red";
  } else if (userChoice === "paper" && compChoice === "paper") {
    drawScore++;
    massage = "Match draw! Computer selected paper";
    bgColor = "black";
  } else if (userChoice === "paper" && compChoice === "stone") {
    userScore++;
    massage = "You won! Computer selected stone";
    bgColor = "green";
  } else if (userChoice === "scissor" && compChoice === "scissor") {
    drawScore++;
    massage = "Match draw! Computer selected scissor";
    bgColor = "black";
  } else if (userChoice === "scissor" && compChoice === "paper") {
    userScore++;
    massage = "You won! Computer selected paper";
    bgColor = "green";
  } else if (userChoice === "scissor" && compChoice === "stone") {
    compScore++;
    massage = "You lose! Computer selected stone";
    bgColor = "red";
  }
  updateScore();
  result.textContent = massage;
  resultDiv.style.backgroundColor = bgColor;
}

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    let userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
