let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll(".choice");

let genCompChoice = () => {
  const choices = ["rock", "paper", "scissors"];
  let num = Math.random();
};

let playeGame = (userChoice) => {
  console.log(`User Choice is ${userChoice}`);
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    let userChoice = choice.getAttribute("id");
    console.log("Choice is clicked");
    console.log(userChoice);
    playeGame(userChoice);
  });
});
