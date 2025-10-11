let humanScore = 0;
let computerScore = 0;
const buttons = document.querySelector('#buttons');
const results = document.querySelector('#results');

buttons.addEventListener('click', (event) => {
    let target = event.target;
    if(target.tagName === 'BUTTON'){
        let playerSelection = target.id;
        let computerSelection = getComputerChoice();
        playRound(playerSelection, computerSelection);
        
        if(humanScore >= 5 || computerScore >= 5) {
            results.innerText += "Final score: human " + humanScore + ", computer " + computerScore + "\n";
            let winner = (humanScore >= computerScore) ? "human" : "computer";
            results.innerText += "And the winner is " + winner;
            humanScore = 0;
            computerScore = 0;
        }
    }
})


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

function playRound(humanChoice, computerChoice) {
    results.innerText = "";
    humanChoice = humanChoice.toLowerCase()
    computerChoice = computerChoice.toLowerCase()
    results.innerText += "Your choice: " + humanChoice + ", computer choice: " + computerChoice + "\n";
    if (humanChoice === computerChoice) {
        results.innerText += "Its a draw\n";
    } else if ((humanChoice === "rock" && computerChoice === "scissors")
        || (humanChoice === "scissors" && computerChoice === "paper")
        || (humanChoice === "paper" && computerChoice === "rock")
    ) {
        results.innerText += "You won\n";
        humanScore++;
    } else {
        results.innerText += "Computer won\n";
        computerScore++
    }

}