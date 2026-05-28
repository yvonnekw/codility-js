/*
You are given N counters, initially set to 0, and you have two possible operations on them:

increase(X) − counter X is increased by 1,
max counter − all counters are set to the maximum value of any counter.
A non-empty array A of M integers is given. This array represents consecutive operations:

if A[K] = X, such that 1 ≤ X ≤ N, then operation K is increase(X),
if A[K] = N + 1 then operation K is max counter.
For example, given integer N = 5 and array A such that:

    A[0] = 3
    A[1] = 4
    A[2] = 4
    A[3] = 6
    A[4] = 1
    A[5] = 4
    A[6] = 4
 */

function maxCounters(N, A) {
    const counters = new Array(N).fill(0);
    let maxCounter = 0;
    let lastUpdate = 0;

    for (let i = 0; i < A.length; i++) {
        if (A[i] >= 1 && A[i] <= N) {
            const index = A[i] - 1;
            if (counters[index] < lastUpdate) {
                counters[index] = lastUpdate + 1;
            } else {
                counters[index]++;
            }
            maxCounter = Math.max(maxCounter, counters[index]);
        } else if (A[i] === N + 1) {
            lastUpdate = maxCounter;
        }
    }

    for (let i = 0; i < N; i++) {
        if (counters[i] < lastUpdate) {
            counters[i] = lastUpdate;
        }
    }

    return counters;
}

const N = 5;
const A = [3, 4, 4, 6, 1, 4, 4];
const result = maxCounters(N, A);
console.log(result);