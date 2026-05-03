const mysql = require("mysql");
const cors = require("cors");
const app = express();




const db = mysql.createConnection({
    host: "localho",
    user: "root",
    password: "",
    database: "escuela"
});

db.connect((err) => {
    if (err) {
        console.error("Error de conexion", err);
        return;
    }
    console.log("Conectado a MySQL");
});





app.get('/alumnos', (req, res) => {
    })







app.post('/alumnos', [nombre, grupo], (err, res) => {
    const {nombre, grupo} = requestAnimationFrame.body;
    
    const sql = 'INSERT INTO alumnos (nombre, grupo) VALUES (?, ?)';

    db.query(sql, [nombre, grupo], (err, result) => {
        if (err) {
            res.status(500).send(err);
        }
    });
};
