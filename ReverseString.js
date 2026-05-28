function reverseString(s) {
    // Convert the string to an array of characters, reverse it, and join it back into a string
    return s.split('').reverse().join('');
}

const input = "Hello, World!";
const output = reverseString(input);
console.log(output);    