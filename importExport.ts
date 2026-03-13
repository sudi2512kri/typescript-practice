import helloWorld, { Fruit, basket } from './modules.ts';
import type { FruitBasket, Edible } from './modules.ts';
import myReact from 'my-react';

helloWorld();

function addToBasket(mybasket: FruitBasket, food: Edible) {
  mybasket.push(new Fruit());
  mybasket.push(food);
  console.log(mybasket.length);
}

const apple: Edible = new Fruit();
addToBasket(basket, apple);

