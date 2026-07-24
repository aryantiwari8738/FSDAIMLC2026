
function generateRandom(callback) {
    let randomNumber = Math.floor(Math.random() * 100) + 1; 

    console.log("Generated Number:", randomNumber);

    callback(randomNumber);
}
function checkEvenOdd(number) {
    if (number % 2 === 0) {
        console.log(number + " is Even");
    } else {
        console.log(number + " is Odd");
    }
}
generateRandom(checkEvenOdd);