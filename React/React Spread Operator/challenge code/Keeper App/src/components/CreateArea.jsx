import React, { useState } from "react";

function CreateArea(props) {
  const [ content, setContent ] = useState({
    contentTitle: "",
    contentNote: ""
  });
  const [ error, setError ] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    
    setContent(prevContent => ({
      ...prevContent,
      [name]: value,
      }));
  }

  function submitNote(event) {
    event.preventDefault();
    if (!content.contentNote.trim() || !content.contentTitle.trim()) { 
      setError("Please fill up the all the information");
      return;
    }

    setError("");
    props.onAdd(content);
    setContent({
      contentTitle: "",
      contentNote: ""
    }); 
  }

  return ( 
    <div>
      { error && <div className="banner">{ error }</div> }
      <form>
        <input 
        onChange={handleChange}
        name="contentTitle" 
        placeholder="Title" 
        value={content.contentTitle}
        /> 

        <textarea 
        onChange={handleChange}
        name="contentNote" 
        placeholder="Take a note..." 
        rows="3"
        value={content.contentNote}
        />

        <button
        onClick={submitNote}
        
        >Add</button>
      </form>
    </div>
  );
}

export default CreateArea;
