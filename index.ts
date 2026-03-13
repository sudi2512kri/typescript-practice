const fruits = {
    name: "apple",
    color: "red",
    sweetness: 8
};
function getFruitName({ name }: {name: string, color: string, sweetness: number}): string {
    return name;
};

console.log(getFruitName(fruits));

const anotherGetFruitName = ({name}: {name: string}): string => { return name; }

console.log(anotherGetFruitName(fruits));

const persons = [
    {
        name: "Alice",
        age: 30,
        religious: false,
        city: "New York"
    },
]

const getPeopleOfNewYork = async ():Promise<{name:string, age:number, religious: boolean, city:string}[]> => {
    const people = await Promise.resolve(persons);
    return people.filter(p => p.city === "New York");
};

async function getNYPeople() {
    return await getPeopleOfNewYork();
}

//callbacks
function callSomeoneAfterStudying(name: string, callback: (name:string) => string) {
    console.log(`Studying...`);
    setTimeout(() => {
        callback(name);
    }, 2000);
}

callSomeoneAfterStudying('Bob', (name) => {
    return `Hey ${name}, let's hang out!`;
});

callSomeoneAfterStudying('China', checkMate);

function checkMate(name: string): string {
    return `Hey ${name}, checkmate!`;
}

// default params
function yell(yellMsg: string, misbehave = false) {
    if (misbehave) {
        console.log(yellMsg.toUpperCase());
    } else {
        console.log('Hey');
    }
}

console.log(yell('Do not be bad!'));

//optional params without a default value
function yell2(yellMsg: string, misbehave?:boolean) {
    if (misbehave) {
        console.log(yellMsg.toUpperCase());
    } else {
        console.log('Hey');
    }
}
console.log(yell2('Very bad!'));

//spread parameter
function sum(...numbers: number[]) {
    return numbers.reduce((a, b) => a + b, 0);
}

console.log(sum(1, 2, 3, 4, 5));

enum Colors {
    Red,
    Green,
    Blue
};

let myEnum = Colors.Red; // This works
let myNumber: number = myEnum; // This works
myEnum = 2

enum Seasons {
  winter,
  spring,
  summer,
  autumn,
}

function seasonsGreetings(season: Seasons) {
  if (season === Seasons.winter) return "⛄️";
    if (season === Seasons.spring) return "🌸";
}

const greeting = seasonsGreetings(Seasons.spring);
console.log(greeting);

enum cartoonCharacters {
  tom=1,
  jerry=2,
  bugsbunny="Bugs Bunny",
  goofy="Goofy",
}
console.log('Cartoon Characters:');
console.log(cartoonCharacters.tom);
console.log(cartoonCharacters.jerry);
console.log(cartoonCharacters.bugsbunny);
console.log(cartoonCharacters.goofy);

let myenum = cartoonCharacters.jerry;
let numeral:number = myenum;
numeral =100;
console.log(`Numeral for Jerry: ${numeral}`);

numeral = 10;
console.log(`Updated numeral: ${numeral}`);

let anenum = cartoonCharacters.bugsbunny;
//anenum = "talula"; does not work because anenum is of type cartoonCharacters, which is a union of the enum values. It cannot be assigned a string that is not part of the enum. However, we can assign it another value from the enum, such as:
anenum = cartoonCharacters.goofy;

let simpleState: string;
function simpleUseState(initialState: string): [string, (newState: string) => void] {
  if (!simpleState) {
    simpleState = initialState;
  }
  function updateState(newState: string) {
    simpleState = newState;
  }
  return [simpleState, updateState];
}

const [username, setUsername] = simpleUseState("alexanderson");
const something = simpleUseState("newUsername");