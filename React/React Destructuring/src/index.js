import animals from "./data.js"

// console.log(animals)

const [cat, dog] = animals;
console.log(cat)

const { name, sound } = dog;
console.log(sound)

const { feedingRequirements: {food, water}} = cat

console.log(food, water)