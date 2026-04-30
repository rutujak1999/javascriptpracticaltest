function wordFrequency(text) {
    // convert to lowercase
    text = text.toLowerCase();

    // remove punctuation
    text = text.replace(/[^\w\s]/g, "");

    // split into words
    let words = text.split(/\s+/);

    let result = {};

    // count frequency
    words.forEach(word => {
        if (word) {
            result[word] = (result[word] || 0) + 1;
        }
    });

    return result;
}
//Example
let inputText = "Learning JavaScript is fun! Fun and easy to learn JavaScript.";
let output = wordFrequency(inputText);

console.log(output);