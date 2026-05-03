import React, { useState } from 'react';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import profile from './profile.png';
import './App.css';

// Redirección a Jira
const handleRedirect = () => {
  window.open(
    "https://ingreyeslara.atlassian.net/jira/software/projects/SIB/boards/445",
    "_blank",
    "noopener,noreferrer"
  );
};

// Dashboard después del login
const Dashboard = ({ user }) => (
  <div className="App-header">
    
    <img src={profile} alt="Foto de perfil" className="profile-img-small" />

    <h1>Bienvenido(a), {user.name}</h1>
    <h2>EVALUACIÓN PARCIAL 3</h2>

    <div style={{ padding: '20px' }}>

      <a 
        href="https://www.medikt.com.mx/practicas/ers.pdf" 
        download="ERS_Proyecto.pdf"
        className="download-link"
      >
        <button>DESCARGAR DOCUMENTO ERS</button>
      </a>

    </div>

    <button onClick={handleRedirect}>
      TABLERO JIRA PROYECTO SIBA
    </button>

    <br />

    <button onClick={() => window.location.reload()}>
      CERRAR SESIÓN
    </button>

  </div>
);

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);

  // Tu Client ID
  const clientId = "941946385897-fg0819kmq26rhoj75giiq6v9lupbcsp4.apps.googleusercontent.com";

  const onSuccess = (response) => {
    console.log("Login Success:", response);

    // Aquí solo simulamos el nombre
    setUserData({ name: "Alonso Rocha Rutiaga" });
    setIsLoggedIn(true);
  };

  const onError = () => {
    console.log("Login Failed");
  };

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <div className="App">

        {isLoggedIn ? (
          <Dashboard user={userData} />
        ) : (
          <header className="App-header">

            {/* FOTO */}
            <img src={profile} alt="Foto de perfil" className="profile-img" />

            <h1>ANÁLISIS Y DISEÑO DE SOFTWARE</h1>
            <h2>Alumno(a): Alonso Rocha Rutiaga</h2>

            {/* LINKS */}
            <a
              className="App-link"
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LINKEDIN DE MI PERFIL
            </a>

            <br />

            <a
              className="App-link"
              href="https://www.medikt.com.mx/practicas/documentacion.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              DOCUMENTACIÓN PARCIAL 1
            </a>

            <br />

            <a
              className="App-link"
              href="https://www.medikt.com.mx/practicas/parcial_2.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              DOCUMENTACIÓN PARCIAL 2
            </a>

            {/* BOTÓN GOOGLE */}
            <div style={{ margin: '20px' }}>
              <GoogleLogin
                onSuccess={onSuccess}
                onError={onError}
                useOneTap
              />
            </div>

          </header>
        )}

      </div>
    </GoogleOAuthProvider>
  );
}

export default App;