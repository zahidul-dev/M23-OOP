/**
 * name
 * email
 * age
 * marks
 */
class student {
    name: string
    email: string
    age: number
    marks: number

 // constructor
constructor(name: string, email: string, age: number, marks: number) {
    this.name = name
    this.email = email
    this.age = age
    this.marks = marks
  }
}
// instantiate
// instance
const ratul = new student("Ratul", "ratul@gmail.com", 20, 100)
const hasan = new student("hasan", "hasan@gmail.com", 17, 200)

console.log(ratul)