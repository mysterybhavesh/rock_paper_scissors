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