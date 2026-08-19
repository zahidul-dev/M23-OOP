"use strict";
/**
 * name
 * email
 * age
 * marks
 */
class student {
    name;
    email;
    age;
    marks;
    // constructor
    constructor(name, email, age, marks) {
        this.name = name;
        this.email = email;
        this.age = age;
        this.marks = marks;
    }
}
// instantiate
// instance
const ratul = new student("Ratul", "ratul@gmail.com", 20, 100);
const hasan = new student("hasan", "hasan@gmail.com", 17, 200);
console.log(ratul);
console.log(hasan)