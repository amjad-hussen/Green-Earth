1) What is the difference between var, let, and const?
 Ans:  In JavaScript, var is function-scoped, can be redeclared and reassigned, and is hoisted with undefined. let is block-scoped, can be reassigned but not redeclared in the same scope, and is hoisted but not initialized. const is also block-scoped, cannot be reassigned or redeclared, and is hoisted but not accessible before declaration; however, objects or arrays declared with const can have their contents modified. In modern JS, const is preferred for constants, let for variables that change, and var is generally avoided.

2) What is the difference between map(), forEach(), and filter()?
   Ans: In JavaScript, forEach(), map(), and filter() are array methods but serve different purposes. forEach() simply iterates over an array and executes a function for each element; it doesn’t return anything. map() also iterates over the array, but it transforms each element and returns a new array of the same length with the transformed values. filter() goes through each element and returns a new array containing only the elements that pass a specified condition. So essentially, forEach is for side effects, map is for transforming data, and filter is for selecting data.

3) What are arrow functions in ES6?
   Ans:Arrow functions in ES6 are a concise way to write functions using the => syntax. Unlike regular functions, they have a shorter syntax, do not have their own this, and inherit this from the surrounding context . They’re often used for callbacks or small one-liner functions, making the code cleaner and easier to read.

4) How does destructuring assignment work in ES6?
   Ans: Destructuring assignment in ES6 is a way to extract values from arrays or objects and assign them directly to variables in a concise manner. It allows you to pull out multiple values at once, supports default values, variable renaming, and even nested extraction, making your code cleaner and more readable.


5) Explain template literals in ES6. How are they different from string concatenation?
   Ans: Template literals in ES6 are a way to create strings using backticks (``) instead of quotes. They allow embedding variables and expressions directly inside the string using ${...}, making it easy to build dynamic strings. Unlike traditional string concatenation, which requires using + to join strings and variables, template literals are more readable, support multi-line strings without escape characters, and make complex string construction much cleaner.

   
