let humanScore = 0
let computerScore = 0

console.log(getComputerChoice())
console.log(getHumanChoice())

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