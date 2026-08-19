"use strict";
/**
 * name
 * email
 * age
 * marks
 */
class Student {
    name;
    email;
    age;
    marks;
    // Constructor----> special method
    constructor(name, email, age, marks) {
        this.name = name;
        this.email = email;
        this.age = age;
        this.marks = marks;
    }
    getInfo() {
        const info = `Name: ${this.name}\nEmail: ${this.email}`;
        return info;
    }
}
const ratul = new Student("Ratul", "ratulhasan@gmail.com", 22, 100);
console.log(ratul);
