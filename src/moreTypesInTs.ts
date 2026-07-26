/**
 * 1- type assertion : is a way to tell the TypeScript compiler that you know the type of a variable better than it does. It allows you to override the inferred type of a variable and specify a more specific type. Type assertion is done using the "as" keyword or angle brackets syntax.
 * 
 * Type assertion is useful when you have more information about the type of a variable than TypeScript can infer. It can be used to narrow down the type of a variable, especially when dealing with union types or when working with DOM elements.
 * 
 * 
 * type assertion does not perform any runtime checks or type conversions. It is purely a compile-time construct that helps the TypeScript compiler understand the intended type of a variable.
 * 
 * 
 * 2 - type unknown : is a type that represents any value, but it is safer than the any type because it requires explicit type checking before performing operations on it. It is often used when you want to accept values of any type but still want to enforce some level of type safety.
 * 
 * 
 * if you have a variable of type unknown, you cannot directly access its properties or call methods on it without first performing a type check or type assertion. This helps prevent runtime errors and ensures that you handle the value appropriately based on its actual type.
 * 
 * it is used when you want to accept values of any type but still want to enforce some level of type safety. It is often used in scenarios where you are working with external data or APIs that may return values of different types.
 * 
 * 
 * 
 * 3 - type never : is a type that represents values that never occur. It is used to indicate that a function or expression will never return a value or that a variable will never hold a value. The never type is often used in scenarios where you want to signal that a certain code path should never be reached or that an error will always be thrown.
 */

let response: any = "Hello, TypeScript!";

// Type assertion using "as" keyword
let messageLength: number = (response as string).length;
console.log("Message Length:", messageLength); // Output: Message Length: 18


type Book = {
    title: string;
}

let bookString = '{"title": "who moved my money"}';
let book: Book = JSON.parse(bookString); // or JSON.parse(bookString) as Book
console.log("Book Title:", book.title); // Output: Book Title: who moved my money

const InputElement = document.getElementById("value") as HTMLInputElement;


// unknown and any

let value: any;

value = 10; // valid
value = "Hello";
value = [1, 2, 3];

value.toUpperCase(); // valid, but may cause runtime error if value is not a string

// unknown type is safer than any type because it requires explicit type checking before performing operations on it. It is often used when you want to accept values of any type but still want to enforce some level of type safety.
let unknownValue: unknown;

unknownValue = 10; // valid
unknownValue = "Hello";
unknownValue = [1, 2, 3];

(unknownValue as string).toUpperCase(); 
// other way
if (typeof unknownValue === "string") {
    unknownValue.toUpperCase(); // No error, TypeScript knows it's a string
}


try {
    
} catch (error) {
    // yaha error ka type unknown hai, isliye hum directly error.message ko access nahi kar sakte. hume pehle check karna padega ki error ka type Error hai ya nahi. yaha type guard ka use karke hum error ka type check kar rahe hai. 
    if (error instanceof Error) {
        console.log("Error message:", error.message);
    }
    console.log("Error:", error);
}


// type assertion : mai jo bol rha hu wo data type le lo na

const data: unknown = "Hello, TypeScript!";

const strData: string = data as string; // Type assertion using "as" keyword




// type never : use case : 1 - function that never returns, 2 - variable that never holds a value, 3 - exhaustive checking

// 1 - function that never returns
function throwError(message: string): never {
    throw new Error(message);
}

function infiniteLoop(): never {
    // web server me infinite loop ka use hota hai taki server kabhi band na ho. isliye infinite loop ka return type never hota hai.
    while (true) {
        // Infinite loop, never returns
    }
}

// 2 - variable that never holds a value
let neverValue: never;

// 3 - exhaustive checking
type Shape = "circle" | "square" | "triangle";

function getShapeArea(shape: Shape): number {
    switch (shape) {
        case "circle":
            // Implementation for circle area
            return Math.PI * 1 * 1; // Example implementation for circle area with radius 1
            
        case "square":
            // Implementation for square area
            return 1 * 1; // Example implementation for square area with side 1
            
        case "triangle":
            // Implementation for triangle area
            return 0.5 * 1 * 1; // Example implementation for triangle area with base and height 1
            
        default:
            // Exhaustive checking - this will cause a compile-time error if any case is missing
            const exhaustiveCheck: never = shape;
            throw new Error(`Unhandled shape: ${exhaustiveCheck}`);
    }
}



type Role = "admin" | "user" | "guest";
function handleRole(role: Role) {
    if (role === "admin") {
        console.log("Admin role");
    } else if (role === "user") {
        console.log("User role");
    }
    else if (role === "guest") {
        console.log("Guest role");
    }
    role; // TypeScript will infer the type of role as never here, indicating that all possible cases have been handled
}