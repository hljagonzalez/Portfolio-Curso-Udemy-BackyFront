const express = require('express');
const router = express.Router();
const multer = require('multer');
const controller = require('../controllers/Proyecto');

// Configuración de almacenamiento para multer (subida de imágenes)
const almacenamiento = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './imagenes/');
    },
    filename: (req, file, cb) => {
        // Nombre de archivo: "proyecto_" + timestamp + "_" + nombre_original
        cb(null, "proyecto_" + Date.now() + "_" + file.originalname);
    }
});

const subidas = multer({ storage: almacenamiento });

// Rutas de la API de Proyectos
router.post('/proyecto/crear', controller.crear);
router.get('/proyecto/listar', controller.listar);
router.get('/proyecto/detalle/:id', controller.detalle);
router.put('/proyecto/actualizar/:id', controller.actualizar);
router.delete('/proyecto/eliminar/:id', controller.eliminar);

// Ruta para subir imagen (recibe el archivo con el campo 'file0')
router.post('/proyecto/subir-imagen/:id', [subidas.single('file0')], controller.subirImagen);

// Ruta para mostrar/servir la imagen física
router.get('/proyecto/imagen/:archivo', controller.mostrarImagen);

module.exports = router;
