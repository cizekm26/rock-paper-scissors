let humanScore = 0
let computerScore = 0

const computerSelection = getComputerChoice()
const humanSelection = getHumanChoice()
console.log(playRound(humanSelection, computerSelection))


function getComputerChoice() {
    let randomNumber = parseInt(Math.random() * 3 + 1)
    switch(randomNumber){
        case 1:
            return "rock"
        case 2:
            return "paper"
        default:
            return "scissors"
    }
}

function getHumanChoice() {
    let choice = prompt("Enter rock, paper or scissor:")
    return choice
}

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase()
    computerChoice = computerChoice.toLowerCase()
    console.log(humanChoice, computerChoice)
    if (humanChoice === computerChoice) {
        console.log("Its a draw")
    } else if ((humanChoice === "rock" && computerChoice === "scissors")
        || (humanChoice === "scissors" && computerChoice === "paper")
        || (humanChoice === "paper" && computerChoice === "rock")
    ) {
        console.log("You won")
        humanChoice++;
    } else {
        console.log("Computer won")
        computerChoice++
    }
}