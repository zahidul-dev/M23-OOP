class Animal {
    private _name: string;

    constructor(name: string) {
        this._name = name;
    }

    makeSound(): void {
        console.log("Animal can make sound");
    }
}

class Cat extends Animal {
    makeSound(): void {
        console.log("Meowwwwwwww");
    }
}

const animal = new Animal("Generic Animal");
animal.makeSound(); 

const cat = new Cat("Tommy");
cat.makeSound(); 
