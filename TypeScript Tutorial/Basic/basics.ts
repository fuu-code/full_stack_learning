
let myName: string = "Billy"
let numberOfWheels: number = 4
let isStudent: boolean = false


type Address = {
  street: string,
  city: string,
  country: string
}

type Person = {
  name: string,
  age: number,
  isStudent: boolean

  // putting ? will make that input optional
  address?: Address
}

let person1: Person = {
  name: "billy",
  age: 26,
  isStudent: false,
}

let person2: Person = {
  name: "yasuo",
  age: 42,
  isStudent: false,
  address: {
    street: "123 House",
    city: "any City", 
    country: "PH"
  }
}

function displayInfo(person: Person) {
  console.log(`${person.name} lives at ${person.address?.street}`)
}
displayInfo(person2)

// to run typescript or .ts file
// in terminal put >    node index.ts

let people: Person[] = [person1, person2]

type User = {
  name: string,
  role: "guest" | "member" | "admin"
}

type UserRole = "guest" | "member" | "admin"

let userRole: UserRole = "member"