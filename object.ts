const studentName = "Ratul"
const studentAge = 20
const studentEmail = "ratul@420.com"

const studentName2 = "zahid"
const studentAge2 = 22
const studentEmail2 = "zahid@123.com"

const createStudent = (name: string, age: number, emal: string, marks: number) => {
    const obj = {name, age, emal, marks, forgetPass() {

    }}

return obj
}

const ratul = createStudent("Ratul", 20, "ratulhasan@420.com")

ratul.marks = 0

console.log(ratul)