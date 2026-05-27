const express = require('express');
const cors = require('cors');
const { connection } = require('./database/connection');

// Conectar a la base de datos
connection();

// Crear servidor Express
const app = express();
const puerto = 3900;

// Configurar CORS
app.use(cors());

// Convertir datos del body a objetos js (rutas con json y form-urlencoded)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cargar rutas del proyecto
const rutasProyecto = require('./routes/Proyecto');

// Cargar las rutas
app.use('/api', rutasProyecto);

// Ruta de prueba
app.get('/ruta-prueba', (req, res) => {
    return res.status(200).json({
        mensaje: "Hola Mundo desde mi API de Node!",
        curso: "Curso de NodeJS de Udemy"
    });
});

// Escuchar peticiones http
app.listen(puerto, () => {
    console.log("Servidor corriendo en el puerto " + puerto);
});
