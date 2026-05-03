const express = require("express");

const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

app.get("/Vive", (req, res) => {
    const nombre = req.query.nombre;
    res.send(`Di no a las drogras ${nombre}`);
});

app.listen(3000, () => {
    console.log("El servidor ya esta jalando http://localhost:3000");
})

app.post("/Nombre", (req, res) => {
    const { nombre, edad } = req.body;
    res.send(`Hola ${nombre} acaso tienes ${edad} años?`);
})
