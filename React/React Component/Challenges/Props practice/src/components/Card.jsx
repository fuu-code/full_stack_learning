import React from "react";
import { contacts } from "../contacts";

function CardsTutorial(props) {
  return (
      <div className="card">
        <div className="top">
          <h2 className="name" >{props.name}</h2>
          <img className="circle-img"
            src={props.img}
            alt="avatar_img"
          />
        </div>
        <div className="bottom">
          <p className="info">{props.phone}</p>
          <p className="info">{props.email}</p>
        </div>
      </div>
)}

function CardsLoop() {
  return (
  <div>
    {contacts.map((info) => (
    <div className="card" key={info.name}>
        <div className="top" >
          <h2 className="name" >{info.name}</h2>
          <img className="circle-img"
            src={info.imgURL}
            alt="avatar_img"
          />
        </div>
        <div className="bottom">
          <p className="info">{info.phone}</p>
          <p className="info">{info.email}</p>
        </div>
    </div>
    ))};
  </div>
)}


export default CardsTutorial
export { CardsLoop }