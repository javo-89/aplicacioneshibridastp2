import { Router } from "express";
import * as CommentController from "../controllers/commentController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { validateComment } from "../middleware/validationsMiddleware.js";

const router = Router();

//Crear comentario (POST)-protegido

router.post("/", verifyToken, validateComment, CommentController.createComment);

//Obtener todas los comentarios (GET)-protegido

router.get("/", verifyToken, CommentController.getAllComments);

//Obtener comentario por ID (GET)-protegido

router.get("/:id", verifyToken, CommentController.getCommentById);

//Actualizar comentario (PUT)-protegido

router.put(
  "/:id",
  verifyToken,
  validateComment,
  CommentController.updateComment
);

//Eliminar comentario (DELETE)-protegido
router.delete("/:id", verifyToken, CommentController.deleteComment);

export default router;
