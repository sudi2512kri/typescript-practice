function idontReturn():void {

console.log("I dont return anything");
return;//works because can return undefined
}

function iWillNeverReturn():never{

while(true){}

}

const output1 = iWillNeverReturn() //type is never

const output2 = idontReturn() //type is void

console.log(output2);

type Fruit = {
    name: string;
    color:string;
    subType: Fruit;
}

interface Phol {
    name: string;
    color:string;
}

interface Vegetable extends Phol {
    fiberContent: number;
}
type LinkedList = {
  head: LinkedListNode;
  size: () => number;
  clear: () => void;
  getFirst: () => LinkedListNode;
  getLast: () => LinkedListNode;
};
type LinkedListNode = {
  value: string;
  next?: LinkedListNode;
};
type FruitList = string[];

const fruit: FruitList = ["Apple", "Orange"];
const duplicateList: string[] = fruit;

type EdibleThing = Fruit | Vegetable; //union type
//using type narrowing because edible thing could be a vegetable.
//it will always have name and color but may or may not have fiberContent
//? operator is doing the type narrowing
function eat(thing: EdibleThing): void {
  console.log(`Eating a ${thing.name} which is ${thing.color} and has fiber content of ${'fiberContent' in thing ? thing.fiberContent : 'unknown'}`);
}

interface One {
    name: string;
}
interface Two {
    age:number;
}

type intersectionType = One & Two;
interface SweetFruit {
  name: string;
  sweetness: number;
}
interface Candy {
  name: string;
  sweetness: string;
}
type SweetThing = SweetFruit & Candy;
SweetThing.sweetness; //type is never because it cannot be both a number and a string at the same time.

//literal types
type Direction = "North" | "South" | "East" | "West";
function move(direction: Direction) {
  console.log(`Moving ${direction}`);
}
move("North"); //works
move("Up"); //error because not a valid direction

type First = "first";
let myVar: First = "first"; //works
myVar = "second"; //error because not a valid value for type First