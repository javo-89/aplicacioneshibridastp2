import { Router } from "express";
import * as TaskController from "../controllers/taskController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { validateTask } from "../middleware/validationsMiddleware.js";

const router = Router();

//Crear tarea (POST)-protegido

router.post("/", verifyToken, validateTask, TaskController.createTask);

//Obtener todas las tareas (GET)-protegido

router.get("/", verifyToken, TaskController.getAllTasks);

//Obtener tarea por ID (GET)-protegido

router.get("/:id", verifyToken, TaskController.getTaskById);

//Actualizar tarea (PUT)-protegido

router.put("/:id", verifyToken, validateTask, TaskController.updateTask);

//Eliminar tarea (DELETE)-protegido
router.delete("/:id", verifyToken, TaskController.deleteTask);

export default router;
