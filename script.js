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
  console.log("selected choice is ", userChoice);
  let compChoice = generateChoice();
  console.log("computer choice is ", compChoice);
  let massage = "";
  let bgColor = "";
  if (userChoice === "stone" && compChoice === "scissor") {
    userScore++;
    massage = "You won! Computer selected scissor";
    bgColor = "green";
    console.log("You won the match");
  } else if (userChoice === "stone" && compChoice === "paper") {
    compScore++;
    massage = "You lose! Computer selected paper";
    bgColor = "red";
    console.log("You lost the match");
  } else if (userChoice === "stone" && compChoice === "stone") {
    drawScore++;
    massage = "match draw! Computer selected stone";
    bgColor = "black";
    console.log("Match is draw");
  } else if (userChoice === "paper" && compChoice === "scissor") {
    compScore++;
    massage = "You lose! Computer selected scissor";
    bgColor = "red";
    console.log("You lost the match");
  } else if (userChoice === "paper" && compChoice === "paper") {
    drawScore++;
    massage = "Match draw! Computer selected paper";
    bgColor = "black";
    console.log("Match is draw");
  } else if (userChoice === "paper" && compChoice === "stone") {
    userScore++;
    massage = "You won! Computer selected stone";
    bgColor = "green";
    console.log("You won the match");
  } else if (userChoice === "scissor" && compChoice === "scissor") {
    drawScore++;
    massage = "Match draw! Computer selected scissor";
    bgColor = "black";
    console.log("Match is draw");
  } else if (userChoice === "scissor" && compChoice === "paper") {
    userScore++;
    massage = "You won! Computer selected paper";
    bgColor = "green";
    console.log("You won the match");
  } else if (userChoice === "scissor" && compChoice === "stone") {
    compScore++;
    massage = "You lose! Computer selected stone";
    bgColor = "red";
    console.log("You lost the match");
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
