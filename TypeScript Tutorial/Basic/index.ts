let nextOrderId = 1
let nextPizzaId = 1
let cashInRegister = 100
const orderQueue: Order[] = []

const menu: Pizza[] = [
  { id: nextPizzaId++, name: "Margherita", price: 8},
  { id: nextPizzaId++, name: "Pepperoni", price: 10},
  { id: nextPizzaId++, name: "Hawaiian", price: 10},
  { id: nextPizzaId++, name: "Cheese", price: 9},
]

type Pizza = {
  id: number,
  name: string, 
  price: number
}

type Order =  {
  id: number,
  pizza: Pizza,
  status: "ordered" | "completed"
}

type Status = "ordered" | "completed"


function addNewPizza(newPizza: Omit<Pizza, "id">): Pizza {
  const pizzaObj: Pizza ={
    id: nextPizzaId++,
    ...newPizza
  }
  menu.push(pizzaObj)
  return pizzaObj
}


// Generic Type practice
// function addToArray<T>(array: T[], item: T): T[] {
//   array.push(item);
//   return array
// }

// addToArray<Pizza>(menu, {id: nextPizzaId++, name: "Spinach Cheese", price: 10})
// addToArray<Order>(orderQueue, {id: nextPizzaId++, pizza: menu[2], status: "completed"})






addNewPizza({ name: "Spinach", price: 10 })
addNewPizza({ name: "BBQ", price: 9 })
addNewPizza({ name: "Bacon", price: 11 })

function placeOrder(pizzaName: string): Order | undefined {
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

function completeOrder(orderId: number): Order | undefined {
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



// placeOrder("Spinach")
// completeOrder(1)

console.log("Menu", menu);
console.log("Cash in reg", cashInRegister);
console.log("Order Queue", orderQueue);







