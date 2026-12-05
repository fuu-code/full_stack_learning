import React, { useState } from "react";


function App() {
  
  const [headingText, setHeadingText] = useState("Hello")
  const [isHover, setbgColor] = useState(false)
  function handleClick() {
    setHeadingText("Submitted")
  }
  
  const [name, setName] = useState("")
  function handleChange(event) {
    setName(event.target.value);
  }

  const [userName, setUserName] = useState("")
  function submitValue(event) {
    setUserName(name)
    event.preventDefault();
  }

  return (
    <div className="container">

      <h1>{headingText} World</h1>
      <h1>Hello {name}</h1>
      <h1>Hello {userName}</h1>

      <form onSubmit={submitValue}>

        <input 
          onChange={handleChange} 
          type="text" 
          placeholder="What's your name?" 
          value={name}
          />
      
        <button 
          onMouseOver ={()=>setbgColor(true)} 
          onMouseOut ={()=>setbgColor(false)} 
          style={{backgroundColor: isHover ? "black" : "white"}}
          >Submit</button><br></br>

      </form>

      <button onClick={handleClick}>Change Hello</button>

    </div>
  );
}

export default App;
