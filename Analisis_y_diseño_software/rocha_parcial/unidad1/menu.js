import React from 'react';
import { Link } from 'react-router-dom';
import './styles.css'; 

function Menu() {
  return (
    <div className="card-container">
      <div className="card">
        <h1>Centro de Descargas</h1>
        <p>Haz clic en los botones para obtener tus archivos PDF.</p>
        
        <div className="label-p">p</div>

        <div className="button-group">
          <a href="#" className="btn btn-blue">Comandos Básicos de React</a>
          <a href="#" className="btn btn-green">ISO / Estándar IEEE</a>
          <a href="#" className="btn btn-green">Requerimientos Funcionales y No Funcionales</a>
          <a href="#" className="btn btn-dark" style={{ width: '40%' }}>343a-400</a>
          <a href="#" className="btn btn-dark">Código Python Algoritmo SHA-256</a>
          
          {/* Usamos Link para volver a la página de Samantha */}
          <Link to="/evaluacion" className="btn btn-dark btn-full">
            Regresar al Proyecto Principal
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Menu;