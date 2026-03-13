class Fruit {
    name: string;
    sweetness: number = 5; // Default sweetness level
    color?: string;
    seedless!: boolean; //null assertion operator

    constructor(name: string, sweetness?: number, color?: string, seedless?: boolean) {
        this.name = name;
        if (sweetness) {
            this.sweetness = sweetness;
        }
        if (color) {
            this.color = color;
        }
        this.seedless = seedless || false; // Default to false if not provided
    }
    fullName() {
        return `${this.name} is a ${this.color} fruit with a sweetness level of ${this.sweetness}.`;
    }
}

const apple = new Fruit("Apple", 8, "red");
const banana = new Fruit("Banana", 9, "yellow");

console.log(apple.fullName());
console.log(banana.fullName());
console.log(typeof Fruit);

const fruitBasket: Fruit[] = [apple, banana];
fruitBasket.push(new Fruit("Pear", 7, "green"));

class EdibleThing {
    name: string;
    color: string;
    static isFresh: boolean = true;
    static daysOnShelf: number = 1;
    constructor(name: string, color: string) {
        this.name = name;
        this.color = color;
    }
    describe() {
        return `${this.name} is a ${this.color} edible thing.`;
    }
    static markNotEdible() {
        this.isFresh = this.daysOnShelf > 4 ? false : true;
    }
}

class SweetPotato extends EdibleThing {
    sweetness: number;
    static cook() {
        console.log("Cooking the sweet potato...");
    }
    static cookingTime: number;
    constructor(name: string, color: string, sweetness: number = 5) {  // Make sweetness optional
        super(name, color);
        this.sweetness = sweetness;
    }
}

const potato = new SweetPotato("Sweet Potato", "orange", 5);
//to demo accessing static properties and methods
SweetPotato.cook();
SweetPotato.cookingTime = 30;
console.log(`Cooking time for sweet potato: ${SweetPotato.cookingTime} minutes.`);
/*********************************************************************** */
//Annotating class constructors
type EdibleThingConstructor = typeof EdibleThing
// new (name: string, color: string) => EdibleThing

function prepareSquash(constructor: EdibleThingConstructor) {
    const veggie = new constructor("squash", "orange");
    constructor.daysOnShelf = 5; // Simulate the passage of time
    constructor.markNotEdible();
    console.log(`${veggie.name} is ${constructor.isFresh ? "fresh" : "not fresh"}.`);
}
class Something extends EdibleThing {
    name: string;
    constructor(name: string) {
        super(name, "green");
        this.name = name;
    }
}
prepareSquash(Something);// to demo calling static functions
/****************************************************************** */
// Callable Interfaces
interface EdiblesConstructor {
    new(name: string, color: string): EdibleThing;
    isFresh: boolean;
    daysOnShelf: number;
    markNotEdible(): void;
}
// Use it like EdibleThingConstructor
function prepareFood(constructor: EdiblesConstructor) {
    const food = new constructor("carrot", "orange");
    constructor.daysOnShelf = 3;
    // food is typed as EdibleThing
    constructor.markNotEdible();
    console.log(`${food.name} is ${constructor.isFresh ? "fresh" : "not fresh"}.`);
}
prepareFood(Something); // demo usage of callable interfaces for constructors
/****************************************************************** */
//more generic version of the above function
interface AnyFoodConstructor<T extends EdibleThing> {
    new(name: string, color: string, ...args: any[]): T; // Allow extra parameters
    isFresh: boolean;
    daysOnShelf: number;
    markNotEdible(): void;
}
function preparePotato<T extends EdibleThing>(constructor: AnyFoodConstructor<T>) {
    const food = new constructor("japanese potato", "purple");
    // food is typed as T, not just EdibleThing
    return food;  // Returns T (preserves the specific type)
}
// To demo generic version, calling of parents methods and static methods.
const potato2 = preparePotato(SweetPotato);
SweetPotato.markNotEdible();
console.log(`${potato2.describe()} and it is ${SweetPotato.isFresh ? "fresh" : "not fresh"}.`);
/****************************************************************** */
// Abstract Classes

abstract class Food {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    abstract describe(): string; // Abstract method must be implemented by subclasses
}

class Ramen extends Food {
    private flavor: string = "carbonara";
    protected price: number = 0;
    constructor(name: string, price?: number) {
        super(name);
        if (price) {
            this.setPrice(price);
        }
    }
    protected setPrice(price: number) {
        this.price = price;
    }
    describe() {
        return `${this.name} is a delicious ${this.flavor} bowl of ramen.`;
    }
}

class JapRamen extends Ramen {
    private topping: string;
    constructor(name: string, topping: string, price?: number) {
        super(name, price);
        this.topping = topping;
    }
    talkAboutRamen() {
        //const flavour = this.flavor; // Accessing private property from parent class throws ts error
        this.setPrice(15); // Accessing protected method from parent class is allowed
        //can access own private property
        console.log(`${this.name} is a delicious bowl of Japanese ramen with ${this.topping} topping is worth ${this.price}.`);
    }
}

const buldokBrand = new Ramen("Buldok Ramen");
console.log(buldokBrand.describe());
console.log(typeof buldokBrand);

const tonkots = new JapRamen("Tonkotsu Ramen", "pork", 25);

//tonkots.setPrice(12); //protected method only accessible by other functions within the same class
//tonkots.price = 20;//
tonkots.talkAboutRamen();

let person: { readonly name: string } = { name: "Alice" };
console.log(person.name);
//person.name = "Bob"; // Error: Cannot assign to 'name' because it is a read-only property.

//Property Shorthand
class Person {
    constructor(public name: string, private age: number, protected occupation: string) { }
    sayHello() {
        console.log(`Hello, my name is ${this.name}`);
    }
    set job(job: string) {
        this.occupation = job;
    }
    get job() {
        return this.occupation.toUpperCase();
    }
}

const person1 = new Person("Tapi", 30, "Developer");
console.log(person1.name);
console.log(person1.job);// Accessing getter
person1.job = "Senior Developer"; // Using setter to update occupation
console.log(person1); // Accessing the updated occupation directly (not recommended, should use getter)

class Animal {
    #name; // Private field using the # syntax
    constructor(name: string) {
        this.#name = name;
    }
    get name() {
        return this.#name;
    }
    set name(firstname: string){
        this.#name = firstname;
    }
}
const dog = new Animal("Buddy");
console.log(dog.name); // Accessing the name using the getter
dog.name = "Max"; // Updating the name using the setter
console.log(dog.name); // Accessing the updated name using the getter
//console.log(dog.#name); // This would cause a TypeScript error as #name is a ES private field

class Soup {
  constructor(private _name: string) {}
  get name() {
    return this._name;
  }
}

const mysoup = new Soup("Brocolli");

function parseAndDoubleString(input: string): number {
  return parseFloat(input) * 2;
}

type Callback = typeof parseAndDoubleString;

const a = {
  name: "Apple",
  color: "red",
  sweetness: 80,
  hasSeeds: true,
};

//type appleKeys = keyof a;

interface Rectangle{
width:number;
height:number;
}
type RectangleProperties=keyof Rectangle;// type RectangleProperties = "width" | "height"

let rectangle:Rectangle={width:100,height:200};

const appl = {
  name: "Apple",
  color: "red",
  sweetness: 80,
  hasSeeds: true,
};

type appl = keyof typeof apple;



