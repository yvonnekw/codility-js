//Palindrome
function isPalindrome(str) {
    // Remove non-alphanumeric characters and convert to lowercase
    str = str.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();

    // Compare the string with its reverse
    const reversed = str.split('').reverse().join('');
    return str === reversed;
}

const input = "A man a plan a canal Panamabkuuy";
const output = isPalindrome(input);
console.log(output);