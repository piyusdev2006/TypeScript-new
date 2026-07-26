// Basic Type Aliases

type ChaiOrder = {
  type: string;
  sugar: number;
  strong: boolean;
};

function makeChai(order: ChaiOrder) {
  console.log(order);
}

function serveChai(order: ChaiOrder) {
  console.log(order);
}

// Class Implementing a Type Alias
type TRecipe = {
  water: number;
  milk: number;
};

class MasalaChai implements TRecipe {
  water = 100;
  milk = 50;
}

// Interface and Class Implementation
interface CupSize {
  size: "small" | "large";
}

class Chai implements CupSize {
  size: "small" | "large" = "large";
}

// . Literal Union Types
type TType = "masala" | "ginger" | "lemon";

function orderChai(t: TType) {
  console.log(t);
}

// 5. Intersection Types (&)
type BaseChai = {
  teaLeaves: number;
};

type ExtraIngredient = {
  masala: number;
};

type MasalaChaiType = BaseChai & ExtraIngredient;

const cup: MasalaChaiType = {
  teaLeaves: 2,
  masala: 1,
};

// Optional Properties (?)
type User = {
  username: string;
  bio?: string;
};

const u1: User = { username: "Hitesh" };
const u2: User = { username: "Hitesh", bio: "hitesh.ai" };


// Readonly Properties (readonly)

type Config = {
  readonly appName: string;
  version: number;
};

const cfg: Config = {
  appName: "Masterji",
  version: 1,
};

// Error: Cannot assign to 'appName' because it is a read-only property.
// cfg.appName = "ChaiCode"; 