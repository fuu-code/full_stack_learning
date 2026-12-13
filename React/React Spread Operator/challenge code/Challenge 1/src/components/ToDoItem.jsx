import React, { useState } from "react";


// function ToDoItems(props) {
//   const [ isDone, setIsDone ] = useState(false)

//   function handleClick() {
//     setIsDone(prevValue => {
//       return !prevValue;
//     })
//   }

//   return (
//     <div>
//       <li onClick={handleClick} style= {{textDecoration: isDone ? 'line-through' : 'none' }}>{props.text}</li>
//     </div>

//   )
// }


function ToDoItems(props) {

  return (
    <div onClick={() => {
      props.onChecked(props.id)
    }}>
      <li>{props.text}</li>
    </div>

  )
}


export default ToDoItems
