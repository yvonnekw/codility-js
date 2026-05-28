//FindMaxs
function findMaxs(arr) {
    let max1 = -Infinity;
    let max2 = -Infinity;

    for (let num of arr) {
        if (num > max1) {
            max2 = max1;
            max1 = num;
        } else if (num > max2 && num < max1) {
            max2 = num;
        }
    }

    return [max1, max2];
}

const input = [3, 5, 7, 2, 8];
const output = findMaxs(input);
console.log(output);