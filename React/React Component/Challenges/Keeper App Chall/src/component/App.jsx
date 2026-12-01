import React from "react";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx"
import Note from "./Note.jsx"
import notes from "../notes.js"


function App() {
  return (
  <div>
    <Header></Header>
      {notes.map((info) => {
        return (
          <Note
            key={info.id}
            noteContent={info.content}
            noteTitle={info.title}
          />
        );
      })}
    <Footer></Footer>
  </div>
  
)}

export default App