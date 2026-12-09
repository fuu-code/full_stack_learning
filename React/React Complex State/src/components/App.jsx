import React, { useState } from "react";


// Basic
// function App() {
//   const [fName, setFName] = useState("")
//   const [lName, setLName] = useState("")
//   const [submittedFName, setSubmittedFName] = useState("")
//   const [submittedLName, setSubmittedLName] = useState("")

//   function buttonClicked(event) {
//     event.preventDefault()
//     setSubmittedFName(fName)
//     setSubmittedLName(lName)
//   }

//   function updateFName(event) { 
//     setFName(event.target.value)
//   }
//   function updateLName(event) {
//     setLName(event.target.value)
//   }

//   return (

//     <div className="container">
//       <h1>Hello {submittedFName} {submittedLName}</h1>
//       <form>
//         <input onChange={updateFName} value={fName} name="fName" placeholder="First Name" />
//         <input onChange={updateLName} value={lName} name="lName" placeholder="Last Name" />
//         <button onClick={buttonClicked}>Submit</button>
//       </form>
//     </div>

//   );
// }

//Complex
function App() {
  const [fullName, setFullName] = useState({
    fName: "",
    lName: ""
  })

  function handleChange(e) {
    const { value, name } = e.target
   
    setFullName(prevValue => {
      if (name === "fName") {
        return {
          fName: value,
          lName: prevValue.lName
        }
      } else if (name === "lName") {
        return {
          fName: prevValue.fName,
          lName: value
        }
      }
    })
  } 
    
  return (
    <div className="container">
      <h1>Hello {fullName.fName} {fullName.lName} </h1>
      <form>

        <input 
          onChange={handleChange} 
          value={fullName.fName} 
          name="fName" 
          placeholder="First Name" />

        <input 
          onChange={handleChange} 
          value={fullName.lName} 
          name="lName" 
          placeholder="Last Name" />

        <button>Submit</button>
      </form>
    </div>
  );
}



export default App;
