
type Pizza = {
  id: number
  name: string, 
  price: number
}

type Order = {
  id: number,
  pizza: Pizza,
  status: "ordered" | "completed"
}

type Status = "ordered" | "completed"


const menu: Pizza[] = [
  { id: 1, name: "Margherita", price: 8},
  { id: 2, name: "Pepperoni", price: 10},
  { id: 3, name: "Hawaiian", price: 10},
  { id: 4, name: "Cheese", price: 9},
]

let nextOrderId = 0
let cashInRegister = 100
const orderQueue: Order[] = []


function addNewPizza(pizzaObj: Pizza) {
  menu.push(pizzaObj)
}

function placeOrder(pizzaName: string) {
  const selectedPizza = menu.find(pizza => pizza.name.toLowerCase() === pizzaName.toLowerCase())
  if (!selectedPizza) {
    console.error(`${pizzaName} does not exist in the menu`)
    return
  }
  cashInRegister += selectedPizza.price
  const newOrder: Order = { id: nextOrderId++, pizza: selectedPizza, status: "ordered"}
  orderQueue.push(newOrder)
  return newOrder
}

function completeOrder(orderId: number) {
  const selectedOrder = orderQueue.find(id => id.id === orderId)
  if (!selectedOrder) {
    console.error("unable to complete order")
    return
  }
  selectedOrder.status = 'completed' 
  return selectedOrder
}

export function getPizzaDetail(identifier: string | number): Pizza | undefined {
  // const foundPizza = menu.find(item => item.name === identifier || item.id === identifier)
  if (typeof identifier === "string") {
    return menu.find(pizza => pizza.name.toLowerCase() === identifier.toLowerCase())
  } else if (typeof identifier === "number") {
    return menu.find(pizza => pizza.id === identifier)
  } else {
    throw new TypeError("Parameter `identifier` must be either a string or number")
  }
}

addNewPizza({ id: 5, name: "Spinach", price: 10 })
addNewPizza({ id: 6, name: "BBQ", price: 9 })
addNewPizza({ id: 7, name: "Bacon", price: 11 })


// placeOrder("Spinach")
// completeOrder(1)

// console.log("Menu", menu);
// console.log("Cash in reg", cashInRegister);
// console.log("Order Queue", orderQueue);







