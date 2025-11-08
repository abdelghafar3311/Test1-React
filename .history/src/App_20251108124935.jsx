import React, { useState } from "react";

import { IoMdCheckmark } from "react-icons/io";
import "./App.css";

function App() {
  // checked data
  const [checked, setChecked] = useState([]);

  // function checked add list
  const addChecked = (key) => {
    console.log("after: ", key, checked);
    for (let i = 0; i < checked.length; i++) {
      if (checked[i] === key) {
        setChecked(checked.filter((item) => item !== key));
        return console.log(checked);
      }
      setChecked([...checked, key]);
      return console.log(checked);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <header>
          <p>All Pages</p>
          <span
            onClick={() => addChecked("main")}
            className={`checkbox ${checked.includes("main") ? "active" : ""}`}
          >
            <span>
              <IoMdCheckmark />
            </span>
          </span>
        </header>
        <ul>
          <li>
            <p>page 1</p>
            <span
              onClick={() => setChecked(checked === "p1" ? "" : "p1")}
              className={`checkbox ${
                checked === "p1" || checked === "main" ? "active" : ""
              }`}
            >
              <span>
                <IoMdCheckmark />
              </span>
            </span>
          </li>
          <li>
            <p>page 2</p>
            <span
              onClick={() => addChecked("p2")}
              className={`checkbox ${
                checked.includes("p2") || checked.includes("main")
                  ? "active"
                  : ""
              }`}
            >
              <span>
                <IoMdCheckmark />
              </span>
            </span>
          </li>
          <li>
            <p>page 2</p>
            <span
              onClick={() => addChecked("p3")}
              className={`checkbox ${
                checked.includes("p3") || checked.includes("main")
                  ? "active"
                  : ""
              }`}
            >
              <span>
                <IoMdCheckmark />
              </span>
            </span>
          </li>
          <li>
            <p>page 3</p>
            <span
              onClick={() => addChecked("p4")}
              className={`checkbox ${
                checked.includes("p4") || checked.includes("main")
                  ? "active"
                  : ""
              }`}
            >
              <span>
                <IoMdCheckmark />
              </span>
            </span>
          </li>
          <li>
            <p>page 4</p>
            <span
              onClick={() => addChecked("p5")}
              className={`checkbox ${
                checked.includes("p5") || checked.includes("main")
                  ? "active"
                  : ""
              }`}
            >
              <span>
                <IoMdCheckmark />
              </span>
            </span>
          </li>
        </ul>
        <footer>
          <button>Done</button>
        </footer>
      </div>
    </div>
  );
}

export default App;
