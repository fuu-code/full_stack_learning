import React from "react";
import ReactDOM from "react-dom/client";
import App from "./components/App.jsx";
import PI, { doublePI, triplePi } from "./components/piMath.js";
import * as pi from "./components/piMath.js";
import { add, multiply, subtract, divide } from "./components/calculator.js"
import * as Calculator from "./components/calculator.js"
import Card from "./components/Card.jsx";


ReactDOM.createRoot(document.getElementById("root")).render(
  <App></App>
)

ReactDOM.createRoot(document.getElementById("pi")).render(
  <div className="two-columns">
    <ul>
      <li> { PI } </li>
      <li> { doublePI() }</li>
      <li> { Math.round(triplePi() * 10000) / 10000}</li>
    </ul>
    <ul>
      <li> { pi.default } </li>
      <li> { pi.doublePI() }</li>
      <li> { Math.round(pi.triplePi() * 10000) / 10000}</li>
    </ul>
  </div>
)

ReactDOM.createRoot(document.getElementById("calculator")).render(
  <div className="two-columns">
    <ul>
      <li>{add(1, 2)}</li>
      <li>{multiply(2, 3)}</li>
      <li>{subtract(7, 2)}</li>
      <li>{divide(5 ,2)}</li>
    </ul>
    <ul>
      <li>{Calculator.add(1, 2)}</li>
      <li>{Calculator.multiply(2, 3)}</li>
      <li>{Calculator.subtract(7, 2)}</li>
      <li>{Calculator.divide(5 ,2)}</li>
    </ul>
  </div>
)

ReactDOM.createRoot(document.getElementById("props")).render(
  <div className="two-columns">
    <Card 
      name="Saitama"
      img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgrM9NweSQw28dWP8v5P1u6hwuLvmOudasgnsmMCgRtw&s=10"
      tel="+ 123-456-789"
      email="saitama@opm.com"
    />
    <Card 
      name="Genos"
      img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYI0NHdpTifizIH63I_g3Ujr1RYxRM-C3H6pybZ1pWtQ&s=10"
      tel="+ 123-456-789"
      email="genos@opm.com"
    />
  </div>
)






// If you're running this locally in VS Code use the commands:
// npm install
// to install the node modules and
// npm run dev
// to launch your react project in your browser
