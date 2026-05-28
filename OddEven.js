

function oddEven(num) {
    if (num % 2 === 0) {
        console.log("Even")
        return "Even";
    } else {
        console.log("Odd")
        return "Odd";
    }
}

function oddEven2(num) {

    while (num > 1) {
        num = num - 2;
    }
    if (num === 0) {
        console.log("Even")
        return "Even";
    } else {
        console.log("Odd")
        return "Odd";
    }
}

//oddEven(6)
oddEven2(11)