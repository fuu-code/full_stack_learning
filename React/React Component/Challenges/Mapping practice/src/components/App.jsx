import React from "react";
import Entry from "./Entry.jsx"
import { EntryTutorial } from "./Entry.jsx"
import { emojipedia } from "../emojipedia.js";



function createEntry(info) {
  return (
  <EntryTutorial 
      key={info.id}
      nameEmo={info.name}
      icon={info.emoji}
      details={info.meaning}
      />
)}

function App() {
  return (
    <div>
      <h1>
        <span>emojipedia</span>
      </h1>
      
        <Entry />

        <dl className="dictionary">
        {emojipedia.map(createEntry)};
        </dl>

    </div>
  );
}

export default App;
