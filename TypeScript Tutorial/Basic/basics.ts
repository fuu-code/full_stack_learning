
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
// displayInfo(person2)

let people: Person[] = [person1, person2]

// to run typescript or .ts file
// in terminal put >    node index.ts







type UserRole = "guest" | "member" | "admin" | "contributor"

type User = {
  id: number
  username: string,
  role: "guest" | "member" | "admin" | "contributor"
}
// utility types partially updating information
type UpdatedUser = Partial<User>

let nextUserId = 1

const users: User[] = [
  {id: nextUserId++, username: "john_doe", role: "member"},
  {id: nextUserId++, username: "jane_smith", role: "contributor"},
]

function updateUser(id: number, updates: UpdatedUser ) {
  const foundUser = users.find(user => user.id === id)
  if (!foundUser) {
    console.error("User not found")
    return
  }
  Object.assign(foundUser, updates)
}

updateUser(1, { username: "new_john_doe" });
updateUser(2, { role: "admin" })


// Omit Type
function addNewUsers(newUser: Omit<User, "id" >): User {
  const user: User = {
    id:nextUserId++,
    ...newUser
  };
  users.push(user)
  return user
}

addNewUsers({username: "charlie_brown", role: "member" })
// console.log(users);



// any value / optional temporary use DON'T USE production

// let value: any = 5
// value.toLowerCase()
// value = "hi"
// console.log(value);



const gameScores = [14, 21, 33, 42, 59]
const favoriteThings = ["raindrops roses", "bright kettles", "warm mittens"];
const voters = [{ name: "Alice", age: 42 }, { name: "Bob", age: 77 }]

function getLastItem<T>(array: T[]): T | undefined {
  return array[array.length - 1]
}

console.log(getLastItem(gameScores));
console.log(getLastItem(favoriteThings));
console.log(getLastItem(voters));
