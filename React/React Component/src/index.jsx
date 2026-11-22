import React from "react";
import ReactDOM from "react-dom/client";
import App from "./components/App.jsx";
import PI, { doublePI, triplePi } from "./components/piMath.js";
import * as pi from "./components/piMath.js";
import { add, multiply, subtract, divide } from "./components/calculator.js"
import * as Calculator from "./components/calculator.js"

ReactDOM.createRoot(document.getElementById("root")).render(
  <App></App>
)

ReactDOM.createRoot(document.getElementById("pi")).render(
  <div>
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
  <div>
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




// If you're running this locally in VS Code use the commands:
// npm install
// to install the node modules and
// npm run dev
// to launch your react project in your browser
