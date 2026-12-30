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

/* 
Create new function: getHumanChoice
getHumanChoice will return the player's input
*/
function getHumanChoice() {
    const humanChoice = prompt("Rock, Paper, or Scissors?");
    return humanChoice.toLowerCase(); 
}

/* 
Create new function: playGame
playRound function and score variables get placed inside of playGame
playGame allows user to play 5 rounds, print the winner of each round, calculate the overall winner, and print the final scores
*/
function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    const btn = document.querySelectorAll("button");
    btn.forEach((button) => {
        button.addEventListener("click", () => {
            const playerSelection = button.textContent.toLocaleLowerCase();
            const computerSelection = getComputerChoice();

            playRound(playerSelection, computerSelection);
        });
    });

    function playRound(playerSelection, computerSelection) {
    console.log("The Player has chosen: " + playerSelection);
    console.log("The Computer has chosen: " + computerSelection);
    
    const divResults = document.querySelector("#displayResults");
    if (playerSelection === computerSelection) {
        divResults.textContent = "Draw/Tie!";
    }
    else if (playerSelection === "rock" && computerSelection === "paper") {
        computerScore++;
        divResults.textContent = "You lose! Paper beats rock.";
    }
    else if (playerSelection === "rock" && computerSelection === "scissors") {
        humanScore++;
        divResults.textContent = "You win! Rock beats scissors.";
    }
    else if (playerSelection === "paper" && computerSelection === "rock") {
        humanScore++;
        divResults.textContent = "You win! Paper beats rock.";
    }
    else if (playerSelection === "paper" && computerSelection === "scissors") {
        computerScore++;
        divResults.textContent = "You lose! Scissors beats paper.";
    }
    else if (playerSelection === "scissors" && computerSelection === "rock") {
        computerScore++;
        divResults.textContent = "You lose! Rock beats Scissors.";
    }
    else if (playerSelection === "scissors" && computerSelection === "paper") {
        humanScore++;
        divResults.textContent = "You win! Scissors beats paper.";
    }
    else {
        divResults.textContent = "Unknown error occurred."
    }
}
//     for (let i = 0; i < 5; i++) {
//         const humanSelection = getHumanChoice();
//         const computerSelection = getComputerChoice();

//         const roundResult = playRound(humanSelection,computerSelection);
//         console.log(`${roundResult}
// Human Score: ${humanScore}
// Computer Score: ${computerScore}`);
//     }
//     console.log(`Final Scores:
// Human Score: ${humanScore}
// Computer Score: ${computerScore}`);

//     if (humanScore === computerScore) {
//         console.log("Draw/Tie!");
//     }
//     else if (humanScore < computerScore) {
//         console.log("You lose! Computer wins!");
//     }
//     else if (humanScore > computerScore) {
//         console.log("You win! Computer loses!");
//     }
//     else {
//         console.log("Unknown error!");
//     }
}

playGame();