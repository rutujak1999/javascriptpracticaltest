function calculator(input) {
    // Remove spaces and split into numbers and operators
    const tokens = input.match(/\d+|\+|\-|\*|\//g);
    
    // First Pass: Handle multiplication and division
    const stack = [];
    for (let i = 0; i < tokens.length; i++) {
        let token = tokens[i];
        if (token === '*' || token === '/') {
            let prev = parseFloat(stack.pop());
            let next = parseFloat(tokens[++i]);
            stack.push(token === '*' ? prev * next : prev / next);
        } else {
            stack.push(token);
        }
    }

    // Second Pass: Handle addition and subtraction
    let result = parseFloat(stack[0]);
    for (let i = 1; i < stack.length; i += 2) {
        let operator = stack[i];
        let nextValue = parseFloat(stack[i + 1]);
        if (operator === '+') result += nextValue;
        if (operator === '-') result -= nextValue;
    }

    return result;
}

// Example 
const expression = "3 + 5 * 2 - 4 / 2";
console.log(calculator(expression)); 
