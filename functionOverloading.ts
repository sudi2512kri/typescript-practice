// type someType = string | unknown[] | {length: number}; //Using Unions
// function stringOrArray(input:someType):number{
//     if (typeof input === "string" || Array.isArray(input)) {
//         return input.length;
//     } else if (typeof input === "object" && input !== null && "length" in input) {
//         return input.length;
//     }
//     throw new Error("Invalid input type");
// }
function stringOrArray(input:unknown[]):number;
function stringOrArray(input:string):number;
function stringOrArray(input: any):number {
    if (typeof input === "string" || Array.isArray(input)) {
        return input.length;
    } else if (typeof input === "object" && input !== null && "length" in input) {
        return input.length;
    }
    throw new Error("Invalid input type");
}


stringOrArray("Hello"); // Returns 5
stringOrArray([1, 2, 3, 4]); // Returns 4
//Cannot call as below as implementation needs to match all the overload signatures
//stringOrArray({ length: 10 }); // No overload matchis call, and will throw TS error