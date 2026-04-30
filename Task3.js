function filterUser(user) {
    return user.filter(user => user.age > 18);
}

// Example usage
let user = [
    { name: "Alice", age: 22 },
    { name: "Bob", age: 17 },
    { name: "Charlie", age: 19 }
];

let result = filterUser(user);

console.log(result);