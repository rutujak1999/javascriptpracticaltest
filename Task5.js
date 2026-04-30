function groupByLength(words) {
    let result = {};

    words.forEach(word => {
        let length = word.length;

        if (!result[length]) {
            result[length] = [];
        }

        result[length].push(word);
    });

    return result;
}

// Example 
let input = ["dog", "apple", "sun", "table", "cat", "pie"];

console.log(groupByLength(input));