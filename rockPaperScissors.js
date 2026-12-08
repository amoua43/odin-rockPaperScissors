/* Create new function: getComputerChoice */
function getComputerChoice() {
    const randomNum = Math.floor(Math.random() * 3) + 1;
    if (randomNum === 1) {
        return "Rock";
    }
    else if (randomNum === 2) {
        return "Paper";
    }
    else {
        return "Scissors";
    }
}
const result = getComputerChoice();
console.log(result);

