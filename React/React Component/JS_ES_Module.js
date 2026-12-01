var numbers = [3, 56, 2, 48, 5];

//Map -Create a new array by doing something with each item in an array.
console.log("============= MAP =============")

//1
function double(x) {
  return x * 2
} 
console.log(numbers.map(double))

//2
console.log(numbers.map(function (n) {
  return n * 3
}))

//3 fat arrow
console.log(numbers.map((x) => x * 2))


//1 
var newNum = []
function doubleEach(x) {
  newNum.push(x * 2)
}
numbers.forEach(doubleEach);
console.log(newNum)

//2
var newNumSimple = []
numbers.forEach(function (x) {
  newNumSimple.push(x * 3)
})
console.log(newNumSimple)


console.log("============= FILTER =============")
//Filter - Create a new array by keeping the items that return true.

console.log(numbers.filter(function (num) {
  return num < 10
}))

// fat arrow
var filtered = []
numbers.forEach((n) => {
  if (n < 10) {
    filtered.push(n)
  }
})
console.log(filtered)



console.log("============= REDUCE =============")
//Reduce - Accumulate a value by doing something to each item in an array.

var reduceNum = numbers.reduce((accumulator, currentNum) => 
  accumulator + currentNum
)
console.log(reduceNum)


var newN = 0
numbers.forEach((currentNum) => {
  newN += currentNum
})
console.log(newN)



console.log("============= FIND =============")
//Find - find the first item that matches from an array.


const findNum = numbers.find((num) => 
  num > 10
)
console.log(findNum)

// fat arrow
const curlyNum = numbers.find((x) => {
  return x > 10
})
console.log(curlyNum)



console.log("============= FINDINDEX =============")
//FindIndex - find the index of the first item that matches.

const index = numbers.findIndex((num) => 
  num > 10, 
)
console.log(`${index} \n${numbers[index]}`)


// If you're running this locally in VS Code use the commands:
// npm install
// to install the node modules and
// npm run dev
// to launch your react project in your browser



// Arrays
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter

// String.Substring
//https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/substring


import emojipedia from "./Challenges/Mapping practice/src/emojipedia.js"


console.log(emojipedia.map((info) => 
  info.meaning.substring(0, 100) 
))

var meanings = []
emojipedia.map((desc) => {
  meanings.push( desc.meaning.substring(0, 100))
})
console.log(meanings)

