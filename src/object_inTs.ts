const chai = {
    name: 'chai',
    price: 5.0,
    sugar: 2,
    strong: true,
}

// typescript interally infers this as a type with the following structure: always

/**
 * {
    name: string;
    price: number;
    sugar: number;
    strong: boolean;
}
 */


// Object type declararion in typescript

let chaiOrder: {
    name: string;
    price: number;
    isHot: boolean;
}


// using the above declaration, we can assign a value to chaiOrder as follows:

chaiOrder = {
    name: 'chai',
    price: 5.0,
    isHot: true,
}

// aslias of object type in typescript
type chaiOrderType = {
    name: string;
    price: number;
    ingredients: string[];
}

const adrakChai: chaiOrderType = {
    name: 'adrak chai',
    price: 16.0,
    ingredients: ['tea leaves', 'milk', 'sugar', 'ginger'],
}

// duck typing in typescript:  it's a structural type system, which means that two objects are considered to be of the same type if they have the same shape. This is also known as "duck typing". look alike pe viswas krta hai

type Cup = {
    size: string;
}

let smallCup: Cup = {
    size: "400ml",
}

let bigCup = {
    size: "500ml",
    material: "glass"
}

smallCup = bigCup; // this is allowed because smallCup and bigCup have the same shape, even though they are different types. This is known as "duck typing".

// structural typing vs duck typing : in ts there are always issue related to type compatibility


type Brew = {
    brewTime: number;
}

const coffee = {
    brewTime: 5,
    beans: "africa"
}

const chaiBrew: Brew = coffee  // duck typing

type User = {
    username: string;
    password: string;
}


const user: User = {
    username: "codewithpiyus",
    password: "12345",
}


// datatype splitout in typescript:  we can split out the datatype of an object into a separate type alias, and then use that type alias to define the type of the object. This is useful when we want to reuse the same type in multiple places.

// spliting the datatype of an object into a separate type alias, and then using that type alias to define the type of the object. This is useful when we want to reuse the same type in multiple places.

// example
const myChai: Chai = {  
    name: 'chai',
    price: 5.0,
    isHot: true
}


// object

type Item = {
    name: string;
    quantity: number;
}

type Address = {
    street: string;
    pin: number;
}

type Order = {
    id: string;
    items: Item[];
    address: Address;
}

// 
type Chai = {
    name: string;
    price: number;
    isHot: boolean;
}

// hum chai object ke kuch properties ko optional bana sakte hai, jisse ki hum chai object ke kuch properties ko pass na karein to bhi koi error na aaye. iske liye hum Partial utility type ka use karte hai.
const updatedChai = (updates: Partial<Chai>) => {
    console.log("Updating chai with the following updates:", updates);
}

updatedChai({
    price: 6.0,
    isHot: false,
}); // valid
updatedChai({}); // valid


// type optional ho ya required
type chaiOrder = {
    name?: string;
    quantity: number;
}

// jab bhi chai ka order place hoga optional ko bhi pass krna hoga
const placeOrder = (order: Required<chaiOrder>) => {
    console.log("Placing order for:", order);
}

// is tarike se
placeOrder({
    name: "chai",
    quantity: 2,
}); // valid



// pick : a utility type that allows you to create a new type by picking a set of properties from an existing type. This is useful when you want to create a new type that only includes a subset of the properties of an existing type.
type ChaiDetails = Pick<Chai, "name" | "price">;

const chaiDetails: ChaiDetails = {
    name: "chai",
    price: 5.0,
}; // valid


// omit : a utility type that allows you to create a new type by omitting a set of properties from an existing type. This is useful when you want to create a new type that excludes certain properties of an existing type.
type ChaiWithomit = {
    name: string;
    isHot: boolean;
    price: number;
    secretIngredient: string;
}

type ChaiWithoutSecret = Omit<ChaiWithomit, "secretIngredient">;

