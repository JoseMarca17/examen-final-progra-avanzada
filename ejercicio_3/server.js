const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let estudiantesDB = [
    { id: 1, nombre: "Jose Andres Marca", carrera: "Ingeniería de Sistemas" }
];

app.post('/estudiantes', (req, res) => {
    const { nombre, carrera } = req.body;

    if (!nombre || !carrera) {
        return res.status(400).json({ error: "Falta el nombre o la carrera en el body" });
    }

    const nuevoEstudiante = {
        id: estudiantesDB.length + 1,
        nombre,
        carrera
    };

    estudiantesDB.push(nuevoEstudiante);

    res.status(201).json(nuevoEstudiante);
});

app.get('/estudiantes', (req, res) => {
    res.status(200).json(estudiantesDB);
});

app.listen(PORT, () => {
    console.log(`=== Servidor EMI corriendo con éxito en http://localhost:${PORT} ===`);
    console.log(`Rutas disponibles:`);
    console.log(` -> POST http://localhost:${PORT}/estudiantes`);
    console.log(` -> GET  http://localhost:${PORT}/estudiantes`);
});