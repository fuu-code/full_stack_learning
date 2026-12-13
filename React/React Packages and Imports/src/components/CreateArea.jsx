import React, { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { Fab } from "@mui/material";
import { Zoom } from "@mui/material";
import { use } from "react";


function CreateArea(props) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [note, setNote] = useState({
    title: "",
    content: ""
  });
  const [ error, setError ] = useState("");
  

  function handleChange(event) {
    const { name, value } = event.target;

    setNote(prevNote => {
      return {
        ...prevNote,
        [name]: value
      };
    });
  }

  function expand() {
    setIsExpanded(true)
  }

  function submitNote(event) {
    event.preventDefault();
    if (!note.content.trim() || !note.title.trim()) { 
      setError("Please fill up the all the information");
      return;
    }

    setError("");
    props.onAdd(note);
    setNote({
      title: "",
      content: ""
    }); 
  }

  return (
    <div>
      { error && <div className="banner">{ error }</div> }
      <form className="create-note">

        { isExpanded===true && 
          <input
            name="title"
            onChange={handleChange}
            value={note.title}
            placeholder="Title"
          />
        }

        <textarea
          name="content"
          onChange={handleChange}
          value={note.content}
          placeholder="Take a note..."
          rows={!isExpanded ? 1 : 3}
          onClick={expand}
        />

        {isExpanded===true && 
          <Zoom in={true}>
          <Fab onClick={submitNote}>
            <AddIcon 
              sx={{
                  color: 'white', // Your default (non-white) color
                  '&:hover': {
                    color: '#e7b52b !important', // Forces your custom hover color
                  },
                }}     
            />
          </Fab>
          </Zoom>
        }

      </form>
    </div>
  );
}

export default CreateArea;
