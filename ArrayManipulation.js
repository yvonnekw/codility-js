
/*The Problem**

**Input:** `["Anindita", "is", "in", "the", "interview"]`
**Output:** `["Anindita", "the", "in", "is", "interview"]`
 */

function reverseArray(arr) {
    let left = 1;
    let right = arr.length - 2;

    while (left < right) {
        
        [arr[left], arr[right]] = [arr[right], arr[left]];
        left++;
        right--;
    }

    return arr;
}


const input = ["Anindita", "is", "in", "the", "interview"];
const output = reverseArray(input);
console.log(output);