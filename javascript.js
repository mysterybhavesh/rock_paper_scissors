function camelise(string) {
    // Translate "border-left-width" to "borderLeftWidth"
    array = string.split('-')
    camelised = array.map((element, index) => index == 0 ? element : element[0].toUpperCase() + element.slice(1));
    return camelised.join('')
}


function filterRange(arr, a, b) {
    // Return an array of elements with values higher or equal to a and lower or equal to b
    return arr.filter(item => (item >= a) && (item <= b))
}

function filterRangeInPlace(arr, a, b) {
    // Return an array of elements with values higher or equal to a and lower or equal to b
    return arr.forEach((item, index, arr) => {
            if (item < a || item > b) arr.splice(index, 1)
        }
    )
}

// #############################################################################################################################
// #############################################################################################################################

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


// #############################################################################################################################
// #############################################################################################################################


function sortDesc(arr) {
    // Return an array of elements with values higher or equal to a and lower or equal to b
    return arr.sort(( a, b ) => b - a )
}

function copySorted(arr) {
    return arr.slice().sort()
}

function sortByAge(arr) {
    return arr.sort((a, b) => a.age - b.age )
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i-- ) {
        let j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]]
    }
}


// #############################################################################################################################
// #############################################################################################################################


function getAverageAge(arr) {
    return arr.reduce( (sum, item) => sum + item.age , 0) / arr.length
}

// SELF-WORKING SOLUTION
//
// function unique(arr) {
//     // Traverse the given array and push the element to the new unique_array if it's not already present.
//     let unique_array = []
//     original: for (let i = 0; i < arr.length; i++) {
//         for (let j = 0; j < unique_array.length; j++) {
//             if (arr[i] == unique_array[j]) {
//                 unique_array.push()
//                 continue original;
//             }
//         }
//         unique_array.push(arr[i])
//     }
//     return unique_array
// }

function unique(arr) {
    // Traverse the given array and push the element to the new unique_array if it's not already present.
    let unique_array = []

    for (let item of arr) {
        if (!unique_array.includes(item)) unique_array.push(item)
    }
    return unique_array
}

function groupById(arr) {
    obj = {}

    array = arr.forEach( item => obj[item.id] = item)
    return obj
}

function reduceById(arr) {
    return arr.reduce((obj, item) => obj[item.id] = item, {})
}
