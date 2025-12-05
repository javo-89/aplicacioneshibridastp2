import * as CommentService from "../services/commentService.js";
import * as TaskService from "../services/taskService.js";

//Crear comentario

export const createComment = async (req, res) => {
  try {
    const { taskId, content } = req.body;

    //Traer la tarea para obtener el projecId asociado
    const task = await TaskService.getTaskById(taskId);

    if (!task) {
      return res.status(404).json({ message: "Tarea no encontrada" });
    }

    //Armar el objeto a crear
    const commentData = {
      content,
      taskId,
      projectId: task.projectId, // asigna automáticamente
      userId: req.user.id, // viene del verifyToken
    };

    const comment = await CommentService.createComment(commentData);
    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//obtener todos los comentarios

export const getAllComments = async (req, res) => {
  try {
    const comments = await CommentService.getAllComments();
    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Obtener comentario por ID

export const getCommentById = async (req, res) => {
  try {
    const comment = await CommentService.getCommentById(req.params.id);
    res.status(200).json(comment);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

//Actualizar comentario

export const updateComment = async (req, res) => {
  try {
    const comment = await CommentService.updateComment(req.params.id, req.body);
    res.status(200).json(comment);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

//Eliminar comment
export const deleteComment = async (req, res) => {
  try {
    const comment = await CommentService.deleteComment(req.params.id);
    res.status(200).json({ message: "Comentario eliminado", comment });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};
