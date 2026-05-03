import profile from './profilee.png'; 
import './App.css';
import perfil from './profilee.png';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={profile} className="profile-img" style={{ width: '200px', }}alt="Mi perfil"/>

        <h1>Evaluación parcial 1</h1>

        <p className="student-name">
          Alumno(a): <strong>Keila Yuridia Cervantes Guerrero</strong>
        </p>

        <div className="links-container">
          <a
            className="App-link"
            href="https://www.linkedin.com/in/alonso-rocha-982b313a4/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LINKED IN DE MI PERFIL
          </a>
          
          <br />

          <a className="App-link" href="./secundaria.html">
              DOCUMENTACIÓN PARCIAL 1
          </a>
        </div>
      </header>
    </div>
  );
}

export default App;