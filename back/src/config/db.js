//Función de db.js es conectar el back con MONGODB usando Mongoose(librería de NOde.js para trabajar con MongoDB)

import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const connect = await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB conectado en:", connect.connection.host); // host es la direccion del servidor donde esta corriendo mongo (localhost)
  } catch (error) {
    console.error("Error al conectar con MongoDB:", error.message);
    process.exit(1); // corta la appa si no se conecta. se pone uno porque 0 significa salida sin errores, cualquier otro número significa salida con error
  }
};
