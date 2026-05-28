/*
that, given an array A of N integers, returns the smallest positive integer (greater than 0) that does not occur in A.

For example, given A = [1, 3, 6, 4, 1, 2], the function should return 5.
 */



/*
This is a demo task.

Write a function:

class Solution { public int solution(int[] A); }

that, given an array A of N integers, returns the smallest positive integer (greater than 0) that does not occur in A.

For example, given A = [1, 3, 6, 4, 1, 2], the function should return 5.

Given A = [1, 2, 3], the function should return 4.

Given A = [−1, −3], the function should return 1.


 */

function missingInteger(A) {
    const positiveSet = new Set(A.filter(num => num > 0));
    let smallestMissing = 1;

    while (positiveSet.has(smallestMissing)) {
        smallestMissing++;
    }

    return smallestMissing;
}

const A = [1, 3, 6, 4, 1, 2];
const result = missingInteger(A);
console.log(result);    