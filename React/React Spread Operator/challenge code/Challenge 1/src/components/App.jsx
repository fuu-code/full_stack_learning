import React, { useState } from "react";
import ToDoItems from "./ToDoItem.jsx";
import InputArea from "./InputArea.jsx";

function App() {
  const [items, setItems] = useState([])

  function addItem(inputText) {
    setItems(prevItems => {
      return [...prevItems, inputText]
    });  
  }

  function deleteItem(id) {
    setItems(prevItems => {
      return prevItems.filter(
        (items, index) => {
          return index !== id;
        } 
      )
    })
  }

  return (
    <div className="container">
      <div className="heading">
        <h1>To-Do List</h1>
      </div>
      <InputArea 
        onAdd={addItem}
  
      />
      <div>
        <ul >
          {items.map((data, index) => 
            <ToDoItems
              key={index} 
              id={index}
              text={data}
              onChecked={deleteItem}
            />
          )}
        </ul>
      
      </div>
    </div>
  );
}

export default App;
