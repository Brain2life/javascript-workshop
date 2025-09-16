# Understanding Hoisting in JavaScript

If you’ve ever written JavaScript and bumped into a mysterious *“undefined”* or unexpected behavior, chances are you’ve met [**hoisting**](https://www.freecodecamp.org/news/what-is-hoisting-in-javascript-3/). It’s one of those concepts that confuses beginners but becomes crystal clear once you see it in action.

## What Is Hoisting?

In simple words:

> **Hoisting is JavaScript’s default behavior of moving declarations to the top of their scope (before code execution).**

This doesn’t mean the code itself moves. Instead, the [**JavaScript engine**](https://en.wikipedia.org/wiki/List_of_JavaScript_engines) sets aside memory for variables and functions before running your code.

So you can use a function or reference a variable *before* you declare it — but with a few caveats.

## Hoisting with Variables

### Using `var`

Variables declared with `var` are **hoisted** but initialized with `undefined`.

```js
console.log(a); // Output: undefined
var a = 10;
```

Behind the scenes, JavaScript does this:

```js
var a;        // declaration is hoisted
console.log(a); // undefined
a = 10;       // assignment happens here
```

### Using `let` and `const`

With ES6, things got stricter. Variables declared with `let` and `const` are also hoisted, **but they’re not initialized**.

They live in a [**"Temporal Dead Zone" (TDZ)**](https://www.freecodecamp.org/news/javascript-temporal-dead-zone-and-hoisting-explained/) until the line of code where they are declared.

```js
console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b = 20;
```

This behavior prevents accidental use of variables before their declaration.

## Hoisting with Functions

### Function Declarations

Full function declarations are **hoisted with their definitions**.

```js
greet(); // Works fine

function greet() {
  console.log("Hello!");
}
```

This works because the entire function is hoisted, not just its name.

### Function Expressions

When you assign a function to a variable, hoisting works differently.

```js
sayHi(); // Error: sayHi is not a function

var sayHi = function() {
  console.log("Hi!");
};
```

Why? Because only the variable `sayHi` is hoisted (initialized as `undefined`), but the function definition is not.

## Declaring Variables at the Top of Their Scope: Good vs. Bad

When writing JavaScript, one simple habit can save you hours of debugging:  
👉 **always declare your variables at the top of their scope.**

Let’s see why this matters.

### Bad Example

```js
function greetUser() {
  console.log("Hello, " + userName); // ReferenceError!

  let userName = "Maxat";
}
```

At first glance, you might think this will log “Hello, Maxat”.
But instead, it throws an error:

* `userName` exists in memory but is in the **Temporal Dead Zone (TDZ)** because it’s declared with `let`.
* You’re trying to use it before it’s initialized.

### Good Example

```js
function greetUser() {
  let userName = "Maxat"; // declared at the top of the scope
  console.log("Hello, " + userName);
}
```

Now the code runs exactly as expected.

### Another Real-World Example

#### Bad

```js
function calculateTotal(items) {
  if (items.length > 0) {
    total = items.reduce((sum, item) => sum + item.price, 0);
  }
  let total; // declared too late!
  return total;
}
```

This will throw an error because `total` is accessed before it’s initialized.

#### Good

```js
function calculateTotal(items) {
  let total; // declared at the top of the scope
  if (items.length > 0) {
    total = items.reduce((sum, item) => sum + item.price, 0);
  }
  return total;
}
```

Now it’s clear where `total` belongs and when it’s safe to use.

### Why This Matters

* **Readability:** Other developers (or future you) can quickly see all variables used in a scope.
* **Predictability:** No surprises from hoisting or temporal dead zone errors.
* **Maintainability:** Fewer bugs when you refactor or reorder code.

Declaring variables at the top of their scope isn’t just a style choice — it’s a safeguard against JavaScript’s quirks.
It keeps your code clean, predictable, and easier to debug.

## Key Takeaways

* **Declarations are hoisted, not initializations.**
* Variables with `var` are hoisted and initialized as `undefined`.
* Variables with `let` and `const` are hoisted but live in the **temporal dead zone** until declared.
* Function declarations are fully hoisted, but function expressions are not.

## Why Does This Matter?

Hoisting can save you sometimes (like calling a function before it’s declared), but it can also cause subtle bugs if you’re not careful with variable scope.

That’s why modern best practices recommend:

* Always declare variables at the **top** of their scope.
* Prefer `let` and `const` over `var`.
* Use function declarations when you want hoisting, or arrow functions when you want more predictable behavior.

### Final Thoughts

Hoisting isn’t magic — it’s just how the JavaScript engine organizes your code before execution. Once you understand it, those “weird” errors make a lot more sense.

Next time you debug an *“undefined”* or *ReferenceError*, remember:
It’s probably hoisting at work.

## References
- [YouTube: Learn JavaScript Hoisting In 5 Minutes](https://www.youtube.com/watch?v=EvfRXyKa_GI)