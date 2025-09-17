# What Is JIT in JavaScript?

If you’ve ever wondered how JavaScript — once considered a “slow scripting language” — now powers fast, complex web apps like Gmail, Figma, or Netflix, the answer lies in **Just-In-Time (JIT) compilation**

## Compiler, Interpreter, and JIT: What’s the Difference?

When working with programming languages, one of the most fundamental questions is: how does human-readable code turn into instructions that a machine can understand? The answer lies in the way languages are executed, and this usually involves one of three approaches: compilation, interpretation, or a hybrid known as Just-In-Time (JIT) compilation.

A **compiler** translates the entire program into machine code before execution. 

![](../../img/compiler.png)

Once compiled, the program can run directly on the hardware without further translation. This is why compiled languages such as C or C++ often produce very fast executables. The trade-off is that the compilation step takes time, and if there is an error in the code, the program will not run until the error is fixed and the code is recompiled.

An **interpreter**, on the other hand, works differently. Instead of converting the whole program at once, it translates and executes code line by line. 

![](../../img/interpreter.png)

Languages like Python and JavaScript are traditionally interpreted. The main advantage of interpretation is flexibility: developers can run code immediately, test quickly, and debug more easily. However, because the translation happens at runtime, interpreted programs generally run slower than compiled ones.

**Just-In-Time (JIT) compilation** brings the best of both worlds. JIT is used in environments like the [Java Virtual Machine (JVM)](https://en.wikipedia.org/wiki/Java_virtual_machine) or modern [JavaScript engines](https://en.wikipedia.org/wiki/List_of_JavaScript_engines). 

![](../../img/jit.png)

Instead of compiling everything in advance or interpreting line by line, a JIT compiler analyzes the code as it runs. Frequently executed sections (often called “hot paths”) are compiled into machine code on the fly, while less critical parts may still be interpreted. This adaptive approach allows JIT to achieve near-compiled speed while keeping the flexibility of interpreted languages.

In short, the difference lies in when and how the code is translated. A compiler does it all at once before execution, an interpreter does it step by step during execution, and JIT strategically mixes both approaches to optimize performance at runtime.

## How a C Compiler Works: Step by Step

To better understand the idea of a compiler, let’s walk through the compilation process in C. When you write a C program, the compiler doesn’t simply turn your code directly into machine instructions. Instead, it goes through several distinct stages, each producing an intermediate file along the way.

The first stage is **preprocessing**. Here the compiler removes comments, expands included header files, and performs tokenization, which means grouping code into meaningful units. For instance, `#include <stdio.h>` is replaced with the full contents of the `stdio.h` header file. The result of this step is usually saved in a file with the `.i` extension, such as `hello_world.i`.

Next comes **compilation** in the strict sense. During this phase, the preprocessed C code is translated into assembly language, which is a low-level, human-readable representation of machine instructions. This stage produces a file with the `.s` extension, for example `hello_world.s`.

The third step is **assembly**. Here, an assembler takes the assembly code and converts it into object code, which is actual machine code for the target architecture, though still incomplete on its own. This produces an object file with the `.o` extension, such as `hello_world.o`.

Finally, we reach **linking**. In this stage, the compiler’s linker combines your object file with any other object files and libraries your program depends on. These might be standard C libraries or other external libraries you explicitly reference. The linker ensures all references are resolved, meaning every function call and variable points to the correct location. The output of this stage is the final executable program, ready to run on your operating system.

In summary, a C compiler transforms source code into an executable through four stages: preprocessing, compilation, assembly, and linking. Each stage refines the code further until it becomes machine code that your computer can execute directly. This structured process highlights the power of compilers: they serve as translators that bridge the gap between human-readable code and machine-executable instructions.

## JavaScript and Performance

JavaScript is not like C or C++. Those languages are **compiled** ahead of time into machine code that your CPU understands directly.

JavaScript, on the other hand, was originally an **interpreted language** — meaning the browser read and executed code line by line.

![](../../img/compilers_vs_interpreters.png)

[Image source](https://thevaluable.dev/difference-between-compiler-interpreter/)

* **Pro:** Easy to run anywhere (great for the web).
* **Con:** Slow, because the browser had to translate each line every time it ran.

This is where **JIT (Just-In-Time) compilation** comes in.

## What Is JIT Compilation?

**JIT (Just-In-Time)** is a technique where JavaScript engines (like Google’s [V8](https://v8.dev/) in Chrome, or [SpiderMonkey](https://spidermonkey.dev/) in Firefox) **compile JavaScript into optimized machine code while the program is running.**

Instead of interpreting code line by line, JIT looks at the code during execution, figures out what parts are used often, and compiles those parts into fast native instructions.

## How JIT Works (Simplified)

1. **Parsing & Bytecode**

   * The JavaScript engine reads your code and converts it into an intermediate form called **bytecode**.

2. **Interpreter Runs the Code**

   * At first, the engine interprets and executes this bytecode line by line.

3. **Hot Code Detection**

   * If the engine sees that a function or loop is being used *a lot*, it marks it as "hot."

4. **JIT Compilation**

   * The engine compiles this "hot" code into **machine code** that the CPU can run directly.
   * Future executions of that code skip the interpreter and run at near-native speed.

## Example in Practice

```js
function add(a, b) {
  return a + b;
}

// Call it a million times
for (let i = 0; i < 1_000_000; i++) {
  add(5, 10);
}
```

At first, `add()` is run by the interpreter. But after many calls, the JIT compiler kicks in and converts it into optimized machine code. The loop now runs *much faster*.

## Benefits of JIT

* **Speed:** JavaScript runs much faster than pure interpretation.
* **Adaptability:** JIT can optimize based on real-world usage (e.g., inline caching for repeated object shapes).
* **Efficiency:** It compiles *only what’s needed*, not the entire program upfront.

## Trade-Offs

JIT isn’t free:

* **Memory overhead:** The engine must store both interpreted code and compiled code.
* **Startup cost:** The app may start slower until JIT has optimized enough code.
* **De-optimization:** If assumptions change (e.g., variable types switch), JIT might throw away compiled code and fall back to the interpreter.

## References
- [Medium Blog: Let's Understand the JavaScript Just In Time Compiler (JIT) and How the V8 engine works](https://medium.com/@minhaz217/lets-understand-the-javascript-just-in-time-compiler-jit-and-how-the-v8-engine-works-ff6276d131a1)
- [Blog: The Differences Between Interpreter and Compiler Explained](https://thevaluable.dev/difference-between-compiler-interpreter/)