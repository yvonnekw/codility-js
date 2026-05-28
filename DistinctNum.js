/*
 How would you find the only missing number in an array of n distinct numbers in the range [0, n]?

For example: Given [3, 0, 1], the missing number is 2.
*/

function missingNumber(nums) {
    let n = nums.length;

    //console.log(n)

    for (let i = 0; i < n; i++) {
        if (!nums.includes(i)) {
            console.log(i)
            return i;
        }
    }

    return n;
    
}

missingNumber([3, 0, 1])