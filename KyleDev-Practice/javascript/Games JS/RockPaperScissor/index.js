const choices = ["rock", "paper", "scissor"];
const playerDis = document.getElementById("playerDisplay");
const computerDis = document.getElementById("computerDisplay");
const resultDis = document.getElementById("resultDisplay");

const playerscoreDisplay = document.getElementById("playerScoreDisplay");
const computerscoreDisplay = document.getElementById("computerScoreDisplay");

let playerScore = 0;
let computerScore = 0;

function playgame(playerChoice){
   
   const computerChoice = choices[Math.floor(Math.random() * 3)];
   let result = "";

   if(playerChoice === computerChoice){
    result = "It's a tie";
   }
 else{
  switch(playerChoice){
      case "rock":
        result = (computerChoice === "scissor") ? "You Win" : "You Lose";
        break;
      case "paper":
        result = (computerChoice === "rock") ? "You Win" : "You Lose";
        break;
      case "scissor":
        result = (computerChoice === "paper") ? "You Win" : "You Lose";
        break;
  }
 }

 playerDis.textContent = `Player: ${playerChoice}`;
 computerDis.textContent = `Computer: ${computerChoice}`;
 resultDis.textContent = result;

resultDis.classList.remove("greenText", "redText");

 switch (result) {
   case "You Win":
    resultDis.classList.add("greenText");
    playerScore++;
    playerscoreDisplay.textContent = playerScore;
    break;
   case "You Lose":
    resultDis.classList.add("redText");
    computerScore++;
    computerscoreDisplay.textContent = computerScore;
    break;

   
 }
  if (playerScore === 5) {
    resultDis.textContent = "Player Won!";
  window.alert("Player Win");
  
  }
  else if(computerScore === 5) {
  resultDis.textContent = "Computer Win!"
  window.alert("Computer Win");

  
  }
  else{
    return;
  }


}