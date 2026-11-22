import React from "react";

function Card(props) {
  return (
    <div>
      <h1>{props.name}</h1>
      <img
        src={props.img}
        alt="avatar_image"
      ></img>
      <p>{props.tel}</p>
      <p>{props.email}</p>
    </div>
  )
}

export default Card