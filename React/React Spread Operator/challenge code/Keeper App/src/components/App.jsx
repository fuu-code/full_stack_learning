import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";

function App() {
  const [ notes, setNote ] = useState([])

  function addNote(newNote) {
    setNote(prevValue => {
      return [...prevValue, newNote]
    })
  }

  function deleteNote(id) {
    setNote(prevValue => {
      return prevValue.filter((items, index) => {
        return index !== id
      })
    })
  }

  return (
    <div>
      <Header />
      <CreateArea onAdd={addNote} />
      { notes.map((data, index) => 
      <Note 
          key={index}
          id={index} 
          title={data.contentTitle}
          content={data.contentNote}
          onDelete={deleteNote}
       /> 
       )}
      <Footer />
    </div>
  );
}

export default App;
