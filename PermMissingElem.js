/*
An array A consisting of N different integers is given.
The array contains integers in the range [1..(N + 1)], which
means that exactly one element is missing.

Your goal is to find that missing element.
 */

function permMissingElem(A) {
    const n = A.length + 1; // Total number of elements including the missing one
    const totalSum = (n * (n + 1)) / 2; // Sum of first N natural numbers
    const arraySum = A.reduce((acc, val) => acc + val, 0); // Sum of elements in the array
    return totalSum - arraySum; // The missing element is the difference
}

const A = [2, 3, 1, 5];
const result = permMissingElem(A);
console.log(result); // Should output 4