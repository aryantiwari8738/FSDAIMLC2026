function sum(a, b) {
    return a + b;
}

function sumwithmsg(clbk, msg) {
    const result = clbk(20, 40);
    console.log(msg + ": " + result);
}

sumwithmsg(sum, "Hey using calculation with JS");

function loginVerification(username, password, clbk) {
    if (username === "aryan" && password === "12345") {
        clbk();
    } else {
        console.log("Invalid username or password");
    }
}

function welcome() {
    console.log("Login Successful!");
}

loginVerification("aryan", "12345", welcome);

function generateRandom(callback) {
    let randomNumber = Math.floor(Math.random() * 100) + 1; 

    console.log("Generated Number:", randomNumber);
    callback(randomNumber);
}
function checkEvenOdd(number) {
    if(number % 2 === 0){
        console.log(number +"is Even");
    }else{
        console.log(number +"is Odd");
    }
}
generateRandom(checkEvenOdd);