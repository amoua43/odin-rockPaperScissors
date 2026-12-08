/* Global variables */
let humanScore = 0;
let computerScore = 0;

/* 
Create new function: getComputerChoice 
getComputerChoice will return the following strings: rock, paper, or scissors 
*/
function getComputerChoice() {
    const randomNum = Math.floor(Math.random() * 3) + 1;
    if (randomNum === 1) {
        return "rock";
    }
    else if (randomNum === 2) {
        return "paper";
    }
    else {
        return "scissors";
    }
}
const result = getComputerChoice();
console.log("Computer's Choice: " + result);

/* 
Create new function: getHumanChoice
getHumanChoice will return the player's input
*/
function getHumanChoice() {
    const humanChoice = prompt("Rock, Paper, or Scissors?");
    return humanChoice.toLowerCase(); 
}
const humanResult = getHumanChoice();
console.log("Human Choice: " + humanResult);

/* Create new function: playRound */
