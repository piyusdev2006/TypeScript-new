// type narrowing in TypeScript

function printId(id: number | string) {
    if (typeof id === "string") {
        return id; // valid
    } else {
        return id; // valid
    }
}


// truthiness narrowing in TypeScript
function printAll(str?: string | null) {
    if (str) {
        return `${str}`; // valid
    }
    return "No string provided"; // valid
}

// exhaustiveness checking in TypeScript
function orderStatus(status: "success" | "failure" | "pending" | null) {
    if (status === "success") {
        return "Order completed successfully"; // valid
    } else if (status === "failure") {
        return "Order failed"; // valid
    } else if (status === "pending") {
        return "Order is pending"; // valid
    } else {
        return "Unknown order status"; // valid
    }
}

class User {
    // method
    getUserId() {
        return `User ID is: 12345`; // valid
    }
}

class AdminUser {
    getUserId() {
        return `Admin User ID is: 67890`; // valid
    }
}

function printUserId(user: User | AdminUser) {
    if(user instanceof User) {
        return user.getUserId(); // valid
    }
    return user.getUserId(); // valid
}

const result1 = printUserId(new User()); // valid
const result2 = printUserId(new AdminUser()); // valid

console.log(result1); // Output: User ID is: 12345
console.log(result2); // Output: Admin User ID is: 67890


// creating custom types in TypeScript
type UserType = {
    id: string;
    email: string;
}

function isUserType(obj: any): obj is UserType{
    return typeof obj === "object" && obj !== null && typeof obj.id === "string" && typeof obj.email === "string";
}

function printUserDetails(item :UserType | undefined) {
    if (isUserType(item)) {
        return `User ID: ${item.id}, Email: ${item.email}`; // valid
    }
    return "Not a valid user object"; // valid
}
console.log(printUserDetails({ id: "123", email: "user@example.com" }));


type AdminType = {
    id: string;
    email: string;
    role: "admin";
}
type GuestType = {
    id: string;
    email: string;
    role: "guest";
}
type otherType = {
    id: string;
    email: string;
    role: "other";
}

type UserUnionType = AdminType | GuestType | otherType;

// function isAdminType(obj: any): obj is AdminType {
//     return typeof obj === "object" && obj !== null && typeof obj.id === "string" && typeof obj.email === "string" && typeof obj.role === "string";
// }

function printUserUnionDetails(user: UserUnionType) {
    switch (user.role) {
        case "admin":
            return `Admin ID: ${user.id}, Email: ${user.email}, Role: ${user.role}`; // valid
            break;
        case "guest":
            return `Guest ID: ${user.id}, Email: ${user.email}, Role: ${user.role}`;
            break;
        case "other":
            return `Other ID: ${user.id}, Email: ${user.email}, Role: ${user.role}`;
            break;
        default:
            return "Unknown user role"; // valid}   
    }
}


// unknown type in TypeScript
function isStringArray(value: unknown): value is string[] { 
    return Array.isArray(value) && value.every((item)=> typeof item === "string");
}