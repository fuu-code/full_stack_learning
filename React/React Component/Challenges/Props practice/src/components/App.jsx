import React from "react";
import Card from "./Card";
import { contacts } from "../contacts";
import { CardsLoop } from "./Card";


function createCard(contact) {
  return (
    <Card 
    key={contact.id}
    name={contact.name}
    img={contact.imgURL}
    phone={contact.phone}
    email={contact.email}
    />
  )
}


function App() {
  return (
    <div>
      <h1 className="heading">My Contacts</h1>
          <div>
          <Card
            name={contacts[0].name}
            img={contacts[0].imgURL}
            phone={contacts[0].phone}
            email={contacts[0].email}
          />
          <Card
            name={contacts[1].name}
            img={contacts[1].imgURL}
            phone={contacts[1].phone}
            email={contacts[1].email}
          />
          <Card
            name={contacts[2].name}
            img={contacts[2].imgURL}
            phone={contacts[2].phone}
            email={contacts[2].email}
          />
          </div>
        <hr />
          <div>
            <h2>Using map to loop in the dataset</h2>
            {contacts.map(createCard)}
          </div>
        <hr />
          <div>
            <h2>Using .map() to loop from the contacts</h2>
            <CardsLoop/>
          </div>
    </div>
  )
}

export default App;