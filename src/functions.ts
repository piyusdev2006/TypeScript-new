// function me data ya toh aayega ya jayega aur after process kr dega to data ko return kr dega ya kuch return nahi karega

// ye function data process krke kuch return nhi karega, isliye iska return type void hai
function makeChai(type: string, cups: number) {
  console.log(`Making ${cups} cups of ${type} chai...`);
}

makeChai("Masala", 2); // valid


// kuch to return hoga, isliye iska return type number hai
function getChaiPrice(): number {
  return 5.0;
}

// kuch nhi return hoga
function logs(): void {
  console.log(`logs are ready to be viewed`);
}

// option ya default value ko humesha as a last argument pass karna chahiye, taki agar koi value na mile to default value use ho jaye
function calculateTotalPrice(type?: string) {

}


function makeOrder(order: string, cups: number, price: number = 5.0) {
    if (!order) return null;

  const totalPrice = cups * price;
  return `Order placed for ${cups} cups of ${order} chai. Total price: $${totalPrice}`;
}


// complex value in function arguments
function processorder(order: {
    type: string;
    sugar: number;
    size: "small" | "medium" | "large";
}) : number {
    return order.sugar * 2; // just an example calculation
}