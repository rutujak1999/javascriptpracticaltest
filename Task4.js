function sortProduct(product) {
    return product.sort((a, b) => a.price - b.price);
}

// Example usage
let product = [
    { name: "Keyboard", price: 499 },
    { name: "Monitor", price: 8999 },
    { name: "Mouse", price: 299 }
];

let result = sortProduct(product);

console.log(result);