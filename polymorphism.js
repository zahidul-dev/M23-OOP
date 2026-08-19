"use strict";
class Animal {
    _name;
    constructor(name) {
        this._name = name;
    }
    makeSound() {
        console.log("Animal can make sound");
    }
}
class Cat extends Animal {
    makeSound() {
        console.log("Meowwwwwwww");
    }
}
const animal = new Animal("Generic Animal");
animal.makeSound();
const cat = new Cat("Tommy");
cat.makeSound();
