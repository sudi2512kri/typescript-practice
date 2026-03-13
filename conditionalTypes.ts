type AppleLiteral = "Apple";
let fruit1: AppleLiteral = "Apple"; // Valid
//fruit1 = "Banana"; // Error: Type '"Banana"' is not assignable to type '"Apple"'

type LiteralType<T> = T extends string
    ? string
    : T extends number
    ? number
    : T extends boolean
    ? boolean
    : never;

type FruitLiteral = LiteralType<"Apple">;
let fruit2: FruitLiteral = "Apple"; // Valid
fruit2 = "Banana";

type NumbersLiteral = LiteralType<number>;
let weight: NumbersLiteral = 150; // Valid
weight = 200;

type BooleanLiteral = LiteralType<boolean>;
let isRipe: BooleanLiteral = true; // Valid
isRipe = false;

type InvalidLiteral = LiteralType<{}>; // invalidLiteral has type 'never'

type Something = "Something" | null | undefined;
type NonNullableSomething = NonNullable<Something>; // NonNullable removes null and undefined from the type, so NonNullableSomething is just "Something"

let something: NonNullableSomething = "Something"; // Valid
//something = null;

interface A {
    name: string;
    gender: string;
}
interface B extends A {
    age: number;
}

type C = Exclude<keyof B, keyof A>; // Exclude removes keys of A from keys of B, so C is just "age"
type D = Extract<keyof A, keyof B>; // Extract keeps only keys of B that are also in A, so D is "name" |  "gender"

type ABC = "A" | "B" | "C";
type AB = "A" | "B";

type Difference = Exclude<ABC, AB>; // Difference is "C"
type Intersection = Extract<ABC, AB>; // Intersection is "A" | "B"

addClassToElement(document.getElementsByTagName("div")[0] as Element, "myClass");

function addClassToElement(element: ReturnFunctionType<typeof document.getElementsByTagName>[0], className: string){
    element.classList.add(className); // Error: Object is of type 'unknown'.
}

type ReturnFunctionType<T extends (...args: any)=> any> = T extends (...args: any) => infer R ? R : any;

type SecondParameterType<T extends (arg1: any, arg2:any, ...args:any)=>any> = T extends (arg1: any, arg2: infer P, ...args:any)=>any? P : any;

type second = SecondParameterType<typeof addClassToElement>; // second is of type string

type UnwrapArray<T> = T extends (infer U)[] ? U : T;

type Unwrapped = UnwrapArray<string[]>; // Unwrapped is string
type Unwrapped2 = UnwrapArray<number>; // NotUnwrapped is number

type UnwrapPromise<T> = T extends Promise<infer U> ? U : T; // infers the resolved value inside of the promise else we return T as T was not a promise.

type UnwrappedHello = UnwrapPromise<Promise<"hello">>;

type AnyFunction = (...args: any) => any;
type ReturnType<T extends AnyFunction> = T extends (
  ...args: any
) => infer R
  ? R
  : any;

type ConditionalTransform<T> = T extends Promise<infer R> ? R : T;

async function getFruitList() {
  const response = await fetch("https://example.org/fruitList");
  const fruitList: string[] = await response.json();
  return fruitList;
}

type output = ConditionalTransform<ReturnType<typeof getFruitList>>;





