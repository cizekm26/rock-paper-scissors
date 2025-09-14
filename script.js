console.log(getComputerChoice())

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