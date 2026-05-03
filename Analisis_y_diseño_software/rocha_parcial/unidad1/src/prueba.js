import logo from './image.jpg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Hola este es mi primer proyecto, soy Alonso Rocha Rutiaga y estoy aprendiendo React
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          UTD
        </a>
      </header>
    </div>
  );
}

export default App;