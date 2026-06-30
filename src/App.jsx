import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  let name = "Amit";
  let num1 = 10;
  let num2 = 3;

  let digit = 123456789;
  let count = 0;
  while (digit > 0) {
    digit = Math.floor(digit / 10);
    count++;
  }

  return (
    <>
      <h1>Welcome, {name}!</h1>
      <div className="p">
        <ul>
          <li>
            Sum: {num1} + {num2} = {num1 + num2}
          </li>
          <li>
            Difference: {num1} - {num2} = {num1 - num2}
          </li>
          <li>
            Product: {num1} * {num2} = {num1 * num2}
          </li>
          <li>
            Division: {num1} / {num2} = {num1 / num2}
          </li>
          <li>
            Remainder: {num1} % {num2} = {num1 % num2}
          </li>
        </ul>
      </div>

      <br />
      <br />
      <div className="p1">
        <p>The number is: 123456789</p>
        <p>Number of digits in the number is: {count}</p>
      </div>

      <br />
    </>
  );
}

export default App;
