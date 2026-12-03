import React from "react";
import Form from "./Form";

var userIsRegistered = true;


function strike() {
  document.getElementById("root").style.textDecoration = "line-through";
}

function unStrike() {
  document.getElementById("root").style.textDecoration = null;
}


function App() {
  return (
    <div className="container">
        <Form isRegistered = {userIsRegistered}/>


        <h2>Hello World</h2>
        <button onClick={strike}>Change to line-through</button>
        <br></br>
        <button onClick={unStrike}>Change to normal</button>
        
    </div>
    
  );
}

export default App;