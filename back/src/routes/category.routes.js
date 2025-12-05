import { Router } from "express";
import * as CategoryController from "../controllers/categoryController.js";

const router = Router();

//Obtener todas las categorías (GET)-protegido

router.get("/", CategoryController.getAllCategories);

export default router;
