// it only allows you to read the values of the properties, but you cannot modify them. This is useful when you want to create objects that should not be changed after they are created.

// it only create strutcture of the object and not the implementation. This is useful when you want to define a contract for a class without providing any implementation details.

// interface are template for objects, classes and functions

interface Chai {
    flavour: string;
    price: number;
    milk?: boolean;
}

const masalaChai: Chai = {
    flavour: 'Masala',
    price: 10
};

interface Fruit {
    readonly id: number;
    name: string;
    price: number;
}

const apple: Fruit = {
    id: 1,
    name: 'Apple',
    price: 15
};

apple.name = 'Green Apple'; // valid
// apple.id = 2; // Error: Cannot assign to 'id' because it is a read-only property.



// interface with function : here we are using interface to define a contract for a function without providing any implementation details. The function must implement all the properties and methods defined in the interface.


interface ChaiMaker {
    // create a method called makeChai that takes two parameters flavour and milk and returns an object of type Chai
    makeChai(flavour: string, milk: boolean): Chai;
}

const chaiMakers: ChaiMaker = {
    makeChai(flavour: string, milk: boolean): Chai {
        return {
            flavour,
            price: 10,
            milk
        };
    }
};

// example of call signature with usage of interface with function
interface Discountable {
    (price: number): number;
}
const applyDiscount: Discountable = (price) =>  price * 0.8; // Apply 20% discount


interface TeaMachine{
    start(): void; 
    stop(): void;
}

// koi bhi interface use karega toh usse uske andar ke methods ko implement karna padega. Agar koi method implement nahi karega toh error aayega.
const newTeaMachine: TeaMachine = {
    start() {
        console.log("Tea machine started");
    },
    stop() {
        console.log("Tea machine stopped");
    }
}



// index signature : here we are using index signature to define a contract for an object that can have any number of properties with string keys and number values. The object must implement all the properties and methods defined in the interface.
interface FruitBasket {
    [key: string]: number;
}

const myFruitBasket: FruitBasket = {
    "apple": 5,
    "banana": 3,
    "orange": 8
};


// iterface ke andar kai baar hum libraries use krte hai aur system me bhi kuch code hai toh uske liye hum interface ko extend krte hai. Isse hum existing interface ke andar naye properties add kr skte hai aur existing properties ko override kr skte hai.

// suppose ye koi library se aaya 
interface User{
    name: string;
}

// ek interface mai khud bana rha hu jo User hi hoga
interface User{
    age: number;
}

// merged ho gya
const user: User = {
    name: "John",
    age: 30
}



// multiple inheritance : here we are using multiple inheritance to create a new interface that inherits properties and methods from multiple interfaces. The new interface must implement all the properties and methods defined in the inherited interfaces.
interface A {a: string}
interface B { b: string }

interface C extends A, B { c: string }

const obj: C = {
    a: "Hello",
    b: "World",
    c: "!"
}



// how to use interface with class : here we are using interface to define a contract for a class without providing any implementation details. The class must implement all the properties and methods defined in the interface.

interface Animals{
  name: string;
  sound(): void;
}

// 2. in class 'implements' keyword is used to implement the interface. The class must implement all the properties and methods defined in the interface.
class Dog implements Animals{
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  sound(): void {
    console.log("Bhau Bhau");
  }
}


// multiple interface ko implement krne ke liye hum comma ka use krte hai. Aur class ke andar jitne bhi methods hai unko implement krna padega. Agar koi method implement nahi karega toh error aayega.

interface Animal {
  name: string;
  sound(): void;
}

interface Pet {
  play(): void;
}

interface Guard {
  guard(): void;
}


class Dogs implements Animal, Pet, Guard {

    name: string;
    
    constructor(name: string) {
        this.name = name;
    }

    sound(): void {
        console.log("Bhau Bhau");
    }

    play(): void {
        console.log("Dog is playing");
    }

    guard(): void {
        console.log("Dog is guarding");
    }
}


/**
 * interface with Function : two ways to define a function type using interface. The first way is to define a method signature in the interface, and the second way is to define a call signature in the interface.
 * 
 * 1. Method signature : here we are using method signature to define a contract for a function without providing any implementation details. The function must implement all the properties and methods defined in the interface.
 * 
 * 2. Call signature : here we are using call signature to define a contract for a function without providing any implementation details. The function must implement all the properties and methods defined in the interface.
 * 
 * 3. Index signature : here we are using index signature to define a contract for an object that can have any number of properties with string keys and number values. The object must implement all the properties and methods defined in the interface.
 */

// example of method signature with usage of interface with method/function
interface ChaiMaker {
    makeChai(flavour: string, milk: boolean): Chai;
}

// above interface pure function ka type nhi hai , wo bas ek object ka structure define kar rha , jiske andar make chai naam ka method hona jaruri hai. Agar koi class ya object is interface ko implement karega toh uske andar makeChai method hona chahiye. Agar koi class ya object is interface ko implement karega aur makeChai method nahi hoga toh error aayega.
const chaiMaker: ChaiMaker = {
    makeChai(flavour: string, milk: boolean): Chai {
        return {
            flavour,
            price: 10,
            milk
        };
    }
};


// example of function type interface: isme method ka naam nhi hota , ye pure function hota hai
interface Discountable {
    (price: number): number;  // ye bata hai is interface ko use krne wala variable khud ek function hoga
}

// ab ye khud ek function banta hai object nhi
const applyDiscount50: Discountable = (price) =>  price * 0.8; // Apply 20% discount

