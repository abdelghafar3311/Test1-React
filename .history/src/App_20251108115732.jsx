import logo from "./logo.svg";
import "./App.css";

function App() {
  return (
    <div className="App">
      <div>
        <header>
          <div>
            <p>All Pages</p>
            <span className="checkbox">
              <span></span>
            </span>
          </div>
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
