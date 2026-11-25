import React from "react";
import { emojipedia } from "../emojipedia.js"


function Entry() {
  return (
    <div>
      <dl className="dictionary">
        {emojipedia.map((info) => (
        <div className="term" key={info.id}>
          <dt>
            <span className="emoji" role="img" aria-label={info.name}>
              {info.emoji}
            </span>
            <span>{info.name}</span>
          </dt>
          <dd>
            {info.meaning}
          </dd>
        </div>
        ))}
      </dl>
    </div>
  );
}

function EntryTutorial(props) {
    return (
      <div>

        <dl className="dictionary">
        <div className="term" key={props.key}>
          <dt>
            <span className="emoji" role="img" aria-label={props.nameEmo}>
              {props.icon}
            </span>
            <span>{props.nameEmo}</span>
          </dt>
          <dd>
            {props.details}
          </dd>
        </div>
        </dl>

      </div>
    )
}


export default Entry
export { EntryTutorial }