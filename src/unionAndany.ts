let subcriber: string | null = null; // valid

// in api call response
let apiStatus: "success" | "failure" | "pending" = "pending"; // valid
apiStatus = "success"; // vali d

let airlineSeat: "aisle" | "window" | "middle" = "window"; // valid
airlineSeat = "aisle"; // valid


// <any> type in TypeScript
const orders = [100, 200, 300, "400", "500"]; // valid

//dge case disscussed on line 24
let currentOrder: string | undefined; // valid

for (let order of orders) {
    if (order == "400") {
        currentOrder = order; // valid
        break;
    }
}

// agar hum currentOrder ka type string rakh diya aur loop ke through currentOrder me string assign kar diya to ye valid hai, lekin agar hume loop me currentOrder me data assign hi  na go toh yaha error aayeg : Variable 'currentOrder' is used before being assigned. isliye union ka use krke undefined ka use karna chahiye taki agar loop me currentOrder me data assign na ho to ye error na de.
console.log(currentOrder); // Output: 400