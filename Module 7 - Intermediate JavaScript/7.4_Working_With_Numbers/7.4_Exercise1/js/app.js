function randomBetween(min, max) {
    const random = Math.floor(Math.random() * (max - min + 1)) + min;
    return random;
}

console.log(randomBetween(1, 10));
console.log(randomBetween(50, 100));
