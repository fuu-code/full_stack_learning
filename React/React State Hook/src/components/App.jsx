import React, { useState } from "react";



function App() {
  const [count, setCount] = useState(0)
  function increase() { setCount(count + 1) }
  function decrease() { setCount(count - 1) }

  
  const [clock, setTime] = useState(new Date().toLocaleTimeString())
  function showTime() { setTime(new Date().toLocaleTimeString())}
  function flowTime() { 
    setInterval(() => setTime(new Date().toLocaleTimeString()), 1000)
  }

  return (
    <div className="container">
      <h1>{count}</h1>
      <button onClick={increase}>+</button>
      <button onClick={decrease}>-</button>
      <h1>{clock}</h1>
      <button className="button-time" onClick={showTime}>Get Time</button> <br></br>
      <button className="button-time" onClick={flowTime}>Continuous Time</button> <br></br>
    </div>
  );
}

export default App;
