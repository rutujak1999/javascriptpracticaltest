function reverseWords(sentence) {
    return sentence
        .split(" ") //split sentence
        .map(word => word.split("").reverse().join("")) // reverse each word
        .join(" ");//join  sentence
}
//Example
let input = "Hello World From Wisdom Sprouts IT Training Hub";
let output = reverseWords(input);

console.log(output);