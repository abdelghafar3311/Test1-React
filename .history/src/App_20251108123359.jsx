import React, { useState } from "react";

import { IoMdCheckmark } from "react-icons/io";
import "./App.css";

function App() {
  // checked data
  const [checked, setChecked] = useState("");
  return (
    <div className="App">
      <div className="container">
        <header>
          <p>All Pages</p>
          <span
            onClick={() =>
              setChecked(checked === "main" ? "" : !checked ? "main" : "")
            }
            className={`checkbox ${checked === "main" ? "active" : ""}`}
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
        </ul>
        <footer>
          <button>Done</button>
        </footer>
      </div>
    </div>
  );
}

export default App;
