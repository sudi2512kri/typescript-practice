interface Fruit {
    name: string;
    sweetness: number;
}

type Properties<T> = keyof T;
type Values<T> = T[Properties<T>];
type FruitProperties = Properties<Fruit>;
type FruitValues = Values<Fruit>;

type ReadOnlyObjectIdentity<T> = {
    readonly [P in Properties<T>]: T[P]; //like for in loop, iterating over keys of T and creating a new type with same keys and values
};

type ReadOnlyFruit = ReadOnlyObjectIdentity<Fruit>;

interface Vegetable {
    readonly name:string;
    calories: number;
}

type RemoveReadonly<T> = {
    -readonly [P in Properties<T>]: T[P]; //removing readonly modifier from all properties of T
};

type NotReadyOnlyVeggie = RemoveReadonly<Vegetable>;

type Optional<T> = {
    [P in Properties<T>]?: T[P]; //making all properties of T optional
};

type OptionalFruit = Optional<Fruit>;

type Diet = {
    lowCarb?: boolean;
    highProtein?: boolean;
    fats: boolean;
}

type Required<T> = {
    [P in Properties<T>]-?: T[P]; //making all properties of T required
};

type RequiredBloodSugarDiet = Required<Diet>;
