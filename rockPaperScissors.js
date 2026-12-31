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
Create new function: playGame
playGame allows user to play as many rounds as possible, print the winner of each round, calculate the overall winner when user or computer reaches 5 points, and print the final scores
*/
function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    const btn = document.querySelectorAll("button");
    const divResults = document.querySelector("#displayResults");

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
        
        let roundMessage = ""; 
        
        if (playerSelection === computerSelection) {
            roundMessage = "Draw/Tie!";
        }
        else if (playerSelection === "rock" && computerSelection === "paper") {
            computerScore++;
            roundMessage = "You lose! Paper beats rock.";
        }
        else if (playerSelection === "rock" && computerSelection === "scissors") {
            humanScore++;
            roundMessage = "You win! Rock beats scissors.";
        }
        else if (playerSelection === "paper" && computerSelection === "rock") {
            humanScore++;
            roundMessage = "You win! Paper beats rock.";
        }
        else if (playerSelection === "paper" && computerSelection === "scissors") {
            computerScore++;
            roundMessage = "You lose! Scissors beats paper.";
        }
        else if (playerSelection === "scissors" && computerSelection === "rock") {
            computerScore++;
            roundMessage = "You lose! Rock beats Scissors.";
        }
        else if (playerSelection === "scissors" && computerSelection === "paper") {
            humanScore++;
            roundMessage = "You win! Scissors beats paper.";
        }
        else {
            roundMessage = "Unknown error occurred."
        }

        divResults.innerHTML = "";

        const outcomePara = document.createElement("p");
        outcomePara.textContent = roundMessage;

        const scorePara = document.createElement("p");
        scorePara.textContent = `Score => Player: ${humanScore} || Computer: ${computerScore}`;

        const winnerPara = document.createElement("p");
        if (humanScore >= 5) {
            winnerPara.textContent = "You have reached 5 points, you win!";
        }
        else if (computerScore >= 5) {
            winnerPara.textContent = "Computer has reached 5 points, you lose!";
        }
        else {
            winnerPara.textContent = "Keep playing until someone reaches 5 points!";
        }

        divResults.appendChild(outcomePara);
        divResults.appendChild(scorePara);
        divResults.appendChild(winnerPara);
    }

}

playGame();