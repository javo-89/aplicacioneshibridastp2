import {
  createProjectController,
  getAllProjectsController,
  getProjectByIdController,
  updateProjectController,
  deleteProjectController,
} from "../controllers/projectController.js";
import { Router } from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import { validateProject } from "../middleware/validationsMiddleware.js";

const router = Router();

//Crear proyecto (POST)-protegido

router.post("/", verifyToken, validateProject, createProjectController);

//Obtener todas las proyectos (GET)-protegido

router.get("/", verifyToken, getAllProjectsController);

//Obtener proyecto por ID (GET)-protegido

router.get("/:id", verifyToken, getProjectByIdController);

//Actualizar proyecto (PUT)-protegido

router.put("/:id", verifyToken, validateProject, updateProjectController);

//Eliminar proyecto (DELETE)-protegido
router.delete("/:id", verifyToken, deleteProjectController);

export default router;
