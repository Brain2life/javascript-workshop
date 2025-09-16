printHello(); // This function is hoisted (lifted, raised) to the top of the global scope
// printGreeting(); // Will return 'function is not defined' error

// Global scoped function
function printHello() {
    console.log("Hello, Hoisting in JavaScript!")

    printGreeting(); // This function call will be executed as it is hoisted in the local scope

    // Block scoped function
    function printGreeting() {
        console.log("Hello, Maxat")
    }
}

// Variables declared with var are hoisted but initialized with undefined
console.log(a); // Output: undefined
var a = 10;

// console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b = 20;

sayHi(); // Error: sayHi is not a function

var sayHi = function() {
  console.log("Hi!");
};