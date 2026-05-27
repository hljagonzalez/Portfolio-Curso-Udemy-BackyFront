const mongoose = require('mongoose');

const connection = async () => {
    try {
        // Enlace de conexión a MongoDB Atlas
        await mongoose.connect("mongodb+srv://jgongar553_db_user:DYHqxyoiNFz6OXO4@cluster0.azoma6r.mongodb.net/mi_red_social?retryWrites=true&w=majority");
        console.log("Conectado correctamente a la base de datos de MongoDB Atlas (mi_red_social) !!");
    } catch (error) {
        console.log(error);
        throw new Error("No se ha podido conectar a la base de datos !!");
    }
}

module.exports = {
    connection
}
