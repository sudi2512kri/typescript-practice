export default function helloWorld() {
  console.log("Hello, world!");
}

export interface Edible {};
export class Fruit implements Edible {}
export type FruitBasket = Fruit[];

export const basket: FruitBasket = [];

