/*
An array A consisting of N integers is given. Rotation of the array means that each element is shifted right by one index,
and the last element of the array is moved to the first place. For example, the rotation of
array A = [3, 8, 9, 7, 6] is [6, 3, 8, 9, 7] (elements are shifted right by one index and 6 is moved to the first place).
The goal is to rotate array A K times; that is, each element of A will be shifted to the right K times.

Write a function:
 */

function cyclicRotation(A, K) {
    const n = A.length;
    if (n === 0) return A; // Handle empty array

    K = K % n; // Handle cases where K is greater than n
    return A.slice(-K).concat(A.slice(0, n - K));
}

const input = [3, 8, 9, 7, 6];
const K = 3;
const output = cyclicRotation(input, K);
console.log(output);    