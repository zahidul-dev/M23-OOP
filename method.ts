/**
 * name
 * email
 * age
 * marks
 */
class Student {
    name: string
    email: string
    age: number
    marks: number

// Constructor----> special method

    constructor(name:string, email:string, age:number, marks:number) {
        this.name = name
        this.email = email
        this.age = age
        this.marks = marks
    }

  getInfo():string {
    const info = `Name: ${this.name}\nEmail: ${this.email}`
    return info
  }

}

const ratul = new Student("Ratul", "ratulhasan@gmail.com", 22, 100)

console.log(ratul)