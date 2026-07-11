let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll(".choice");

let genCompChoice = () => {
  const choices = ["rock", "paper", "scissors"];
  let num = Math.floor(Math.random() * 3);
  return choices[num];
};

let drawGame = () => {
  console.log("The game was a draw");
  msg.innerText = "Game was a draw, Play Again";
  msg.style.backgroundColor = "#081b31";
};

let showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    console.log("User Won");
    msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
  } else {
    console.log("Computer Won");
    msg.innerText = `You Lost, ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
};

let playeGame = (userChoice) => {
  console.log(`User Choice = ${userChoice}`);
  const compChoice = genCompChoice();
  console.log(`Comp Choice = ${compChoice}`);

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
