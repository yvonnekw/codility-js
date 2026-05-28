/*
A small frog wants to get to the other side of the road. The frog is currently located at
position X and wants to get to a position greater than or equal to Y. The small frog always
jumps a fixed distance, D.
Count the minimal number of jumps that the small frog must perform to reach its target.
 */

function frogJmp(X, Y, D) {
    const distanceToCover = Y - X;
    return Math.ceil(distanceToCover / D);
}

const X = 10;
const Y = 85;
const D = 30;
const result = frogJmp(X, Y, D);
console.log(result);    