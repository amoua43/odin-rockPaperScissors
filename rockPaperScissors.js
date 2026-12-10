/* Global variables */
// let humanScore = 0;
// let computerScore = 0;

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
// const result = getComputerChoice();
// console.log("Computer's Choice: " + result);

/* 
Create new function: getHumanChoice
getHumanChoice will return the player's input
*/
function getHumanChoice() {
    const humanChoice = prompt("Rock, Paper, or Scissors?");
    return humanChoice.toLowerCase(); 
}
// const humanResult = getHumanChoice();
// console.log("Human's Choice: " + humanResult);

/* Create new function: playRound */
// function playRound(humanChoice, computerChoice) {
//     if (humanChoice === computerChoice) {
//         return "Draw/Tie!";
//     }
//     else if (humanChoice === "rock" && computerChoice === "paper") {
//         computerScore++;
//         return "You lose! Paper beats rock.";
//     }
//     else if (humanChoice === "rock" && computerChoice === "scissors") {
//         humanScore++;
//         return "You win! Rock beats scissors.";
//     }
//     else if (humanChoice === "paper" && computerChoice === "rock") {
//         humanScore++;
//         return "You win! Paper beats rock.";
//     }
//     else if (humanChoice === "paper" && computerChoice === "scissors") {
//         computerScore++;
//         return "You lose! Scissors beats paper.";
//     }
//     else if (humanChoice === "scissors" && computerChoice === "rock") {
//         computerScore++;
//         return "You lose! Rock beats Scissors.";
//     }
//     else if (humanChoice === "scissors" && computerChoice === "paper") {
//         humanScore++;
//         return "You win! Scissors beats paper.";
//     }
//     else {
//         return "Unknown error occurred."
//     }
// }

// const humanSelection = getHumanChoice();
// const computerSelection = getComputerChoice();

// console.log(playRound(humanSelection, computerSelection));
// console.log(humanScore);
// console.log(computerScore);

/* 
Create new function: playGame
playRound function and score variables get placed inside of playGame
*/
function playGame(humanChoice, computerChoice) {
    let humanScore = 0;
    let computerScore = 0;

    function playRound() {
    if (humanChoice === computerChoice) {
        return "Draw/Tie!";
    }
    else if (humanChoice === "rock" && computerChoice === "paper") {
        computerScore++;
        return "You lose! Paper beats rock.";
    }
    else if (humanChoice === "rock" && computerChoice === "scissors") {
        humanScore++;
        return "You win! Rock beats scissors.";
    }
    else if (humanChoice === "paper" && computerChoice === "rock") {
        humanScore++;
        return "You win! Paper beats rock.";
    }
    else if (humanChoice === "paper" && computerChoice === "scissors") {
        computerScore++;
        return "You lose! Scissors beats paper.";
    }
    else if (humanChoice === "scissors" && computerChoice === "rock") {
        computerScore++;
        return "You lose! Rock beats Scissors.";
    }
    else if (humanChoice === "scissors" && computerChoice === "paper") {
        humanScore++;
        return "You win! Scissors beats paper.";
    }
    else {
        return "Unknown error occurred."
    }
}
    return `${playRound()}
Human Score: ${humanScore}
Computer Score: ${computerScore}`;
}
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

console.log(playGame(humanSelection,computerSelection));