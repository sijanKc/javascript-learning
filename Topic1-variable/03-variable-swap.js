// Swap two variable values using a temporary variable and then using ES6 destructuring

// Initial values
let a = 5;
let b = 10;

console.log("Before swap:");
console.log("a =", a, "b =", b);

// Using a temporary variable
let temp = a;  // store a in temp
a = b;         // assign b to a
b = temp;      // assign temp to b

console.log("After swap using temp:");
console.log("a =", a, "b =", b);

// Initial values
let x = 5;
let y = 10;

console.log("Before swap:");
console.log("x =", x, "y =", y);

// Using ES6 destructuring
[x, y] = [y, x];

console.log("After swap using ES6 destructuring:");
console.log("x =", x, "y =", y);
