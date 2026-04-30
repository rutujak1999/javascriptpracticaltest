function Slug(text) {
    return text
        .toLowerCase() // lowercase
        .replace(/[^\w\s]/g, "") // remove special characters
        .trim() // remove extra spaces
        .replace(/\s+/g, "-"); // replace spaces with hyphen
}

// Example 
let input = "Learn JavaScript in 30 Days!";
let output = Slug(input);

console.log(output);