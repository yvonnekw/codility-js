/*
A non-empty array A consisting of N integers is given. The consecutive elements of array A represent consecutive cars on a road.

Array A contains only 0s and/or 1s:

0 represents a car traveling east,
1 represents a car traveling west.
The goal is to count passing cars. We say that a pair of cars (P, Q), where 0 ≤ P < Q < N, is passing when P is traveling
to the east and Q is traveling to the west.

For example, consider array A such that:
 */

function passingCars(A) {
    let eastCars = 0;
    let passingCount = 0;

    for (let i = 0; i < A.length; i++) {
        if (A[i] === 0) {
            eastCars++;
        } else if (A[i] === 1) {
            passingCount += eastCars;
            if (passingCount > 1000000000) {
                return -1; // Return -1 if the count exceeds the limit
            }
        }
    }

    return passingCount;
}

const A = [0, 1, 0, 1, 1];
const result = passingCars(A);
console.log(result);