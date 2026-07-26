// readonly array : here we are using readonly keyword to declare an array of strings that cannot be modified
const cities: readonly string[] = ['New York', 'Los Angeles', 'Chicago'];

// cities.push('Houston'); // Error: Property 'push' does not exist on type 'readonly string[]'.