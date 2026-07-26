// Array declaration in TypeScript : variable fruit is declared as an array of strings

// possible ways to declare an array in TypeScript

// Using square brackets
const fruit: string[] = ['apple', 'banana', 'orange'];
const prices: number[] = [15, 20, 30];

// Using Array generic type : here we are using inbuilt type Array to declare an array of numbers

const rating: Array<number> = [4.5, 3.8, 4.9];




// array of objects:
//  with different types of values : here we are using user defined type Fruit to declare an array of Fruit objects with different types of values
// user defined type in array : here we are using user defined type Fruit to declare an array of Fruit objects
type Fruit = {
    name: string;
}

const fruits: Array<Fruit> = [
    { name: 'apple' },
    { name: 'banana' },
    { name: 'orange' }
];

type FruitWithPrice = {
    name: string;
    price: number;
}

const fruitsWithPrice: FruitWithPrice[] = [
    { name: 'apple', price: 15 },
    { name: 'banana', price: 20 },
    { name: 'orange', price: 30 }
]; 
fruitsWithPrice.push({ name: 'grapes', price: 25 }); // adding new object to the array



// readonly array : here we are using readonly keyword to declare an array of strings that cannot be modified

const cities: readonly string[] = ['New York', 'Los Angeles', 'Chicago'];




// multidimensional array : here we are using multidimensional array to declare an array of arrays of numbers

const table: number[][] = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];



// tuples : here we are using tuples to declare an array of fixed length and types

let chaiTuple: [string, number] = ['chai', 10]; // tuple of string and number

chaiTuple[0] = 'coffee'; // valid
chaiTuple = ['tea', 15]; // valid

// chaiTuple= [34, "water"]; // Invalid

let userInfo: [string, number, boolean?] 
userInfo = ['John', 25, true]; // tuple of string, number and boolean
userInfo = ['Jane', 30]; // valid - third element is optional


// readonly tuple : here we are using readonly keyword to declare a tuple of fixed length and types that cannot be modified
const userTuple: readonly [string, number] = ['Naveen', 20];

// named tuple : here we are using named tuple to declare a tuple of fixed length and types with names for each element
const chaiItems: [name: string, price: number] = ['chai', 10]; // named tuple of string and number




// Enums : here we are using enums to declare a set of named constants
// enums: it is a way to define a set of named constants. It can be used to represent a collection of related values, such as days of the week, months of the year, or colors. Enums can be numeric or string-based, and they provide a way to give meaningful names to these values, making the code more readable and maintainable.

// enum declaration : here we are using enum to declare a set of named constants for colors
enum Color {
RED, // 0
    GREEN, // 1
    BLUE // 2
}

// using enum values : here we are using enum values to assign a color to a variable
const size = Color.GREEN; // 1

// best pratices: enums should be used when you have a fixed set of related values that you want to group together. They can make your code more readable and maintainable by giving meaningful names to these values. 
enum checkStatus {
    PENDING = 'PENDING',
    IN_PROGRESS = 'IN_PROGRESS',
    COMPLETED = 'COMPLETED'
}

function updateStatus(status: checkStatus) { 
    console.log(`Status updated to ${status}`);
}

updateStatus(checkStatus.IN_PROGRESS); // Status updated to IN_PROGRESS
updateStatus(checkStatus.COMPLETED); // Status updated to COMPLETED

const enum status {
    PENDING = 'PENDING',
    IN_PROGRESS = 'IN_PROGRESS',
    COMPLETED = 'COMPLETED'
}

const currentStatus = status.PENDING; // currentStatus is of type status and can only have values defined in the enum

// example : of gotcha
let t: [string, number] = ['hello', 10]; // tuple of string and number
t.push('world'); // valid - push method is allowed on tuple :- at the end tuple ek array hi hota hai so push method is allowed on tuple