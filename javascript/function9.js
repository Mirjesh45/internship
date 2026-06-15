function findMax(arr) {
    let max = arr[0];

    for (let num of arr) {
        if (num > max) {
            max = num;
        }
    }

    return max;
}
console.log(findMax([10, 50, 30, 80, 20]));