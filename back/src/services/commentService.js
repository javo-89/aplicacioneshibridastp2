import Comment from "../models/Comment.js";

//Crear comenteario
export const createComment = async (commentData) => {
  try {
    const comment = await Comment.create(commentData);
    return comment;
  } catch (error) {
    throw new Error(error.message);
  }
};

//Obtener todos los comentarios

export const getAllComments = async () => {
  try {
    const comments = await Comment.find().populate("userId taskId projectId");
    return comments;
  } catch (error) {
    throw new Error(error.message);
  }
};

//Obtener comentarios por id

export const getCommentById = async (id) => {
  try {
    const comment = await Comment.findById(id).populate(
      "userId taskId projectId"
    );
    if (!comment) {
      throw new Error("Comentario no encontrado");
    }
    return comment;
  } catch (error) {
    throw new Error(error.message);
  }
};

//Actualizar comentario

export const updateComment = async (id, updateData) => {
  try {
    const comment = await Comment.findByIdAndUpdate(id, updateData, {
      new: true,
    });
    if (!comment) {
      throw new Error("Comentario no encontrado");
    }
    return comment;
  } catch (error) {
    throw new Error(error.message);
  }
};

//Borrar comentario

export const deleteComment = async (id) => {
  try {
    const comment = await Comment.findByIdAndDelete(id);
    if (!comment) {
      throw new Error("Comentario no encontrado");
    }
    return comment;
  } catch (error) {
    throw new Error(error.message);
  }
};
