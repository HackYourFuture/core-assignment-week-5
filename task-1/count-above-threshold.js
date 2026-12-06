function countAboveTreshold(numbers, treshold) {
    let count = 0

    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] > treshold) {
        count++;
        }
    }

    return count;
}

console.log(countAboveTreshold([12, 67, 45, 7, 30], 12));