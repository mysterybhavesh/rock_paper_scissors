let choices = ['rock', 'paper', 'scissor'];
let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    choice_index = Math.floor(Math.random() * 3);

    return choices[choice_index]
}

function getHumanChoice() {
    let input = prompt('Enter you choice:');
    let choice = input.toLowerCase();
    let valid = choices.includes(choice);

    if (valid) {

        return choice
        
    } else {
        console.log("You've made an invalid choice");

        return "invalid"
    }
}

function playRound(humanChoice, computerChoice) {
    let winningChoice = getWinningChoice(humanChoice, computerChoice);

    console.log(`You played ${humanChoice} against computer's ${computerChoice}`)

    if (humanChoice == winningChoice) {
        roundwinner = 'You';
        humanScore += 1
    } else {
        roundwinner = 'Computer';
        computerScore += 1
    }

    console.log(`${roundwinner} won this round!`)
    console.log(`YourScore: ${humanScore}\nComputerScore: ${computerScore}`)

}

function getWinningChoice(choice1, choice2) {

    for (i = 1; i <= 2; i += 1) {
        if (choice1 == 'rock' && choice2 == 'scissor') {
            return choice1

        } else if (choice1 == 'paper' && choice2 == 'rock') {
            return choice1

        } else if (choice1 == 'scissor' && choice2 == 'paper') {
            return choice1

        }

        [choice1, choice2] = [choice2, choice1]
    }

    return choice2
}

let humanSelection, computerSelection

function play_game() {
    let winner
    
    for (j = 1; j <= 5; j += 1) {

        humanSelection = getHumanChoice();
        computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection)
    }

    highest_scorer = computerScore > humanScore ? 'Computer' : 'You'
    winning_score = Math.max(computerScore, humanScore)

    console.log(`${highest_scorer} scored the highest: ${winning_score}/5!`)
}

play_game()