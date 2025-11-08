import logo from "./logo.svg";
import "./App.css";

function App() {
  return (
    <div className="App">
      <div>
        <header>
          <div>
            <p>All Pages</p>
            <input type="checkbox" />
          </div>
        </header>
        <ul>
          <li>
            <p>page 1</p>
            <input type="checkbox" />
          </li>
        </ul>
        <footer>
          <button>Submit</button>
        </footer>
      </div>
    </div>
  );
}

export default App;
