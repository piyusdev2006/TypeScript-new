// class Chai {
//     flavor: string;
//     price: number;

//     // constructor(flavor: string, price: number) {
//     //     this.flavor = flavor;
//     //     this.price = price;
//     // }

//     constructor(flavor: string) {
//         this.flavor = flavor;
//         console.log(`Flavor: ${this.flavor}`);
//     }
    
// }

// const chai = new Chai("Ginger");

// chai.flavor = 'Masala';


// Access Modifiers : here we are using access modifiers to control the visibility of class members. There are three access modifiers in TypeScript: public, private and protected. By default, all class members are public.

class Chai {
  // public variable
  public flavour: string = "Masala";

  // private variable
  private secretIngredient: string = "Cardamom";
    // method to reveal the secret ingredient
    
  revealSecretIngredient() {
    return this.secretIngredient;
    }
}

class Shop {
  // protected variable
  protected shopName = "Chaiwala";
}

class Branch extends Shop {
    getName() {
        return this.shopName; // valid - shopName is protected and can be accessed in derived class
    }
}

new Branch().getName(); // valid - shopName is protected and can be accessed in derived class


class Wallet {
    // private variable
    #balance: number = 1000;

    getBalance() {
        return this.#balance; // valid - #balance is private and can be accessed within the class
    }
}

const wallet = new Wallet();
console.log(wallet.getBalance()); // Output: 1000

// readonly properties : here we are using readonly keyword to declare a variable that cannot be modified after it is initialize


class Cup{
    readonly capacity: number;

    constructor(capacity: number) {
        this.capacity = capacity;
    }
}
const cup = new Cup(250);
console.log(cup.capacity); // Output: 250
// cup.capacity = 300; // Error: Cannot assign to 'capacity' because it is a read-only property.




const chai = new Chai();

console.log(chai.revealSecretIngredient()); // Output: Cardamom


//controlled gates : ye getter aur setter methods
class ModernChai {
    private _sugar = 2; 

    // getter

    get sugar() {
        return this._sugar;
    }

    set sugar(value: number) {
        if(value < 0 || value > 5) {
            console.error("Invalid sugar level. Please enter a value between 0 and 5.");
        } else {
            this._sugar = value;
        }
    }
}

const chaiobj = new ModernChai();
chaiobj.sugar = 3; // valid
console.log(chaiobj.sugar); // Output: 3



// static properties and methods : here we are using static keyword to declare a variable or method that belongs to the class rather than an instance of the class. Static members can be accessed without creating an instance of the class.

class Tea {
  static teaType = "Green Tea";

  // 1. Explicitly declare the property outside the constructor
  flavour: string;

  // 2. Accept it as a regular variable and assign it manually
  constructor(flavour: string) {
    this.flavour = flavour;
  }
}

console.log(Tea.teaType);
const tea = new Tea("Masala");
console.log(tea.flavour);




// abstract classes : here we are using abstract keyword to declare a class that cannot be instantiated. Abstract classes are meant to be extended by other classes and can contain abstract methods that must be implemented by the derived classes.

abstract class Beverage {
    abstract setDetails(): void;
    abstract getDetails(): string;

}

class Coffee extends Beverage {
    flavour: string;
    price: number;

    constructor(flavour: string, price: number) {
        super();
        this.flavour = flavour;
        this.price = price;
     }
    
    setDetails() {
        this.flavour = "Espresso";
        this.price = 100;
    }

    getDetails() {
        return `Flavour: ${this.flavour}, Price: ${this.price}`;
    }
}

const coffee = new Coffee("Espresso", 100);
coffee.setDetails();
console.log(coffee.getDetails()); // Output: Flavour: Espresso, Price: 100



//composition : here we are using composition to create a relationship between two classes where one class contains an instance of another class. Composition is a way to build complex objects by combining simpler objects.
class Heater {
    heat(){}
}

class chaiMaker{
    constructor(private heater: Heater) { }
    make() {
        this.heater.heat();
    }
}