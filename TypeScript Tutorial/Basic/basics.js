const menu = [
  {name: "Margherita", price: 8},
  {name: "Pepperoni", price: 10},
  {name: "Hawaiian", price: 10},
  {name: "Cheese", price: 9},
]

var nextOrderId = 0
var cashInRegister = 100
const orderQueue = []


function addNewPizza(pizzaObj) {
  menu.push(pizzaObj)
}

function placeOrder(pizzaName) {
  const selectedPizza = menu.find(pizza => pizza.name.toLowerCase() === pizzaName.toLowerCase())
  cashInRegister += selectedPizza.price
  const newOrder = { id: nextOrderId++, pizza: selectedPizza, status: "ordered"}
  orderQueue.push(newOrder)
  return newOrder
}

function completeOrder(orderId) {
  const selectedOrder = menu.find(id => id.id === orderId)
  selectedOrder.status = 'completed'
  return selectedOrder
}


addNewPizza({ name: "Spinach", price: 10 })
addNewPizza({ name: "BBQ", price: 9 })
addNewPizza({ name: "Bacon", price: 11 })

placeOrder("Spinach")
completeOrder("1")

console.log("Menu", menu);
console.log("Cash in reg", cashInRegister);
console.log("Order Queue", orderQueue);