const Proyecto = require('../models/Proyecto');
const fs = require('fs');
const path = require('path');

// Método para guardar un nuevo proyecto
const crear = async (req, res) => {
    let params = req.body;

    const proyecto = new Proyecto(params);

    try {
        const proyectoGuardado = await proyecto.save();
        return res.status(200).json({
            status: "success",
            proyecto: proyectoGuardado,
            mensaje: "Proyecto creado con éxito !!"
        });
    } catch (error) {
        return res.status(400).json({
            status: "error",
            mensaje: "No se ha guardado el proyecto"
        });
    }
}

// Método para listar todos los proyectos
const listar = async (req, res) => {
    try {
        let consulta = Proyecto.find({});
        
        if (req.query.limit) {
            consulta.limit(parseInt(req.query.limit));
        }

        const proyectos = await consulta.sort({ created_at: -1 }).exec();

        return res.status(200).json({
            status: "success",
            contador: proyectos.length,
            proyectos
        });
    } catch (error) {
        return res.status(404).json({
            status: "error",
            mensaje: "No se han encontrado proyectos"
        });
    }
}

// Método para ver un único proyecto por ID
const detalle = async (req, res) => {
    let id = req.params.id;

    try {
        const proyecto = await Proyecto.findById(id);

        if (!proyecto) {
            return res.status(404).json({
                status: "error",
                mensaje: "No existe el proyecto buscado"
            });
        }

        return res.status(200).json({
            status: "success",
            proyecto
        });
    } catch (error) {
        return res.status(400).json({
            status: "error",
            mensaje: "Error al buscar el proyecto (ID no válido)"
        });
    }
}

// Método para actualizar un proyecto
const actualizar = async (req, res) => {
    let id = req.params.id;
    let params = req.body;

    try {
        const proyectoActualizado = await Proyecto.findByIdAndUpdate(id, params, { new: true });

        if (!proyectoActualizado) {
            return res.status(404).json({
                status: "error",
                mensaje: "No existe el proyecto para actualizar"
            });
        }

        return res.status(200).json({
            status: "success",
            proyecto: proyectoActualizado,
            mensaje: "Proyecto actualizado con éxito !!"
        });
    } catch (error) {
        return res.status(400).json({
            status: "error",
            mensaje: "Error al actualizar el proyecto"
        });
    }
}

// Método para eliminar un proyecto
const eliminar = async (req, res) => {
    let id = req.params.id;

    try {
        const proyectoEliminado = await Proyecto.findByIdAndDelete(id);

        if (!proyectoEliminado) {
            return res.status(404).json({
                status: "error",
                mensaje: "No se ha encontrado el proyecto para eliminar"
            });
        }

        return res.status(200).json({
            status: "success",
            proyecto: proyectoEliminado,
            mensaje: "Proyecto eliminado correctamente"
        });
    } catch (error) {
        return res.status(400).json({
            status: "error",
            mensaje: "Error al intentar eliminar el proyecto"
        });
    }
}

// Método para subir imagen
const subirImagen = async (req, res) => {
    let id = req.params.id;

    if (!req.file) {
        return res.status(400).json({
            status: "error",
            mensaje: "Petición inválida, no se ha subido ningún archivo"
        });
    }

    let archivo = req.file.filename;
    let archivo_split = archivo.split(".");
    let extension = archivo_split[archivo_split.length - 1].toLowerCase();

    if (extension !== "png" && extension !== "jpg" && extension !== "jpeg" && extension !== "gif") {
        fs.unlink(req.file.path, (error) => {
            return res.status(400).json({
                status: "error",
                mensaje: "Extensión de imagen no válida (solo png, jpg, jpeg, gif)"
            });
        });
    } else {
        try {
            const proyectoActualizado = await Proyecto.findByIdAndUpdate(id, { imagen: archivo }, { new: true });

            if (!proyectoActualizado) {
                return res.status(404).json({
                    status: "error",
                    mensaje: "No se ha encontrado el proyecto para actualizar la imagen"
                });
            }

            return res.status(200).json({
                status: "success",
                proyecto: proyectoActualizado,
                fichero: req.file,
                mensaje: "Imagen subida y asociada correctamente !!"
            });
        } catch (error) {
            return res.status(400).json({
                status: "error",
                mensaje: "Error al actualizar la imagen en el proyecto"
            });
        }
    }
}

// Método para obtener la imagen física del proyecto
const mostrarImagen = (req, res) => {
    let archivo = req.params.archivo;
    let ruta_fisica = "./imagenes/" + archivo;

    fs.exists(ruta_fisica, (existe) => {
        if (existe) {
            return res.sendFile(path.resolve(ruta_fisica));
        } else {
            return res.status(404).json({
                status: "error",
                mensaje: "La imagen no existe"
            });
        }
    });
}

module.exports = {
    crear,
    listar,
    detalle,
    actualizar,
    eliminar,
    subirImagen,
    mostrarImagen
}
