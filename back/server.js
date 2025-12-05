import express from "express"; //Carga express que es el servidor
import cors from "cors"; //Permite que el fron(React) pueda conectarse con el back
import dotenv from "dotenv";
import { connectDB } from "./src/config/db.js";
import authRoutes from "./src/routes/auth.routes.js";
import testRoutes from "./src/routes/test.routes.js";
import taskRoutes from "./src/routes/task.routes.js";
import commentRoutes from "./src/routes/comment.routes.js";
import categoryRoutes from "./src/routes/category.routes.js";
import projectRoutes from "./src/routes/project.routes.js";

dotenv.config(); // carga las variables del .env ose activa el archivo .env

const app = express();

//Middlewares

app.use(cors());
app.use(express.json()); //permite recibir json en las peticiones

//Conexion a la base de datos

connectDB();

//Rutas

app.use("/api/auth", authRoutes); //Conecta con las rutas de autenticación /api/auth/register
//  /api/auth/login

//Rutas de test (endpoint protegido)

app.use("/api/test", testRoutes);

//Ruta para projectos
app.use("/api/projects", projectRoutes);
//Ruta para tareas
app.use("/api/tasks", taskRoutes);
//Ruta para comentarios
app.use("/api/comments", commentRoutes);
//Ruta para categorías
app.use("/api/categories", categoryRoutes);

//Puerto del servidor

const PORT = process.env.PORT || 4000; // se deja el OR por si falla el .env

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`); //enciende el servidor
});
