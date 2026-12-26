
type Pizza = {
  name: string, 
  price: number
}

type Order = {
  id: number,
  pizza: Pizza,
  status: string
}


const menu = [
  {name: "Margherita", price: 8},
  {name: "Pepperoni", price: 10},
  {name: "Hawaiian", price: 10},
  {name: "Cheese", price: 9},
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
  const newOrder = { id: nextOrderId++, pizza: selectedPizza, status: "ordered"}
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


addNewPizza({ name: "Spinach", price: 10 })
addNewPizza({ name: "BBQ", price: 9 })
addNewPizza({ name: "Bacon", price: 11 })

placeOrder("Spinach")
completeOrder(1)

console.log("Menu", menu);
console.log("Cash in reg", cashInRegister);
console.log("Order Queue", orderQueue);