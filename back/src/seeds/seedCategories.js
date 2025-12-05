import { connectDB } from "../config/db.js";
import dotenv from "dotenv";
import Category from "../models/Category.js";

dotenv.config();
await connectDB();

//Datos de ejemplo para las categorías
const categoriesData = [
  { name: "Trabajo", description: "Proyectos relacionados con el trabajo" },
  { name: "Estudio", description: "Proyectos relacionados con el estudio" },
  { name: "Personal", description: "Proyectos personales" },
  { name: "Hobby", description: "Proyectos de ocio o hobbies" },
];

//Función que inserta las categorías
const seedCategories = async () => {
  try {
    // Borramos las categorías existentes, por si ejecutamos el seed nuevamente evitamos duplicados
    await Category.deleteMany();

    //Insertamos las categorías
    await Category.insertMany(categoriesData);

    console.log("Categorías sembradas correctamente");
    process.exit();
  } catch (error) {
    console.error("Error al sembrar categorías:", error.message);
    process.exit(1);
  }
};

// Ejecutamos el seed
seedCategories();

//Nota: este archivo se ejecuta desde la consola con el comando node src/seeds/seedCategories.js
// y de esta forma se carga la coleccion categories.
