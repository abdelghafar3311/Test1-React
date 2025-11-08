import { FaCheck } from "react-icons/fa6";
import "./App.css";

function App() {
  return (
    <div className="App">
      <div>
        <header>
          <p>All Pages</p>
          <span className="checkbox">
            <span>
              <FaCheck />
            </span>
          </span>
        </header>
        <ul>
          <li>
            <p>page 1</p>
            <input type="checkbox" />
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
