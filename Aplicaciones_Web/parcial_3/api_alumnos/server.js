
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// conexión a MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // si tienes contraseña, ponla aquí
    database: 'alumnos'
});

db.connect(err => {
    if (err) {
        console.error('Error de conexión:', err);
        return;
    }
    console.log('Conectado a MySQL');
});

// ruta de prueba
app.get('/', (req, res) => {
    res.send('API funcionando 🚀');
});

app.get('/alumnos', (req, res) => {
    db.query('SELECT * FROM alumnos', (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }
        res.json(result);
    });
});

app.listen(3000, () => {
    console.log('Servidor en http://localhost:3000');
});
