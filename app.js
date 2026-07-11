let userScore = 0;
let compScore = 0;
let userScorePara = document.getElementById("user-score");
let compScorePara = document.getElementById("comp-score");
let resetBtn = document.getElementById("reset");

let choices = document.querySelectorAll(".choice");

// Generate Computer Choice
let genCompChoice = () => {
  const choices = ["rock", "paper", "scissors"];
  let num = Math.floor(Math.random() * 3);
  return choices[num];
};

let drawGame = () => {
  msg.innerText = "Game was a draw, Play Again";
  msg.style.backgroundColor = "#081b31";
};

let showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    msg.innerText = `You Lost, ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
};

// To reset game
let resetGame = () => {
  userScore = 0;
  compScore = 0;
  compScorePara.innerText = compScore;
  userScorePara.innerText = userScore;
  msg.innerText = "Play your move";
  msg.style.backgroundColor = "#081b31";
};

let playeGame = (userChoice) => {
  const compChoice = genCompChoice();

  //Started The Real Game

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "rock" ? true : false;
    } else {
      userWin = compChoice === "paper" ? true : false;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    let userChoice = choice.getAttribute("id");
    playeGame(userChoice);
  });
});

resetBtn.addEventListener("click", resetGame);
