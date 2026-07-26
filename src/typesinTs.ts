// Annotation and Inference in TypeScript

let drink = "water"; // TypeScript infers the type as string means Typescripts khud se samajh gya ki drink variable ka type string hai

// drink = 0;

let cups = Math.random() > 0.5 ? 5 : "1";
// TypeScript infers the type as number and it is known as type inferencing

let fruit = "apple";

// Annotation : explicitly specifying the type of a variable
let userId: string | number;
userId = 123; // valid
userId = "456"; // valid

// userId = true; // invalid,


// Types of Annotation in TypeScript

// 1. Variable Annotation
// example : let age: number = 25;

// 2. Function Annotation
function add(a: number, b: number): number {
  return a + b;
}