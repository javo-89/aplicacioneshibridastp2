import { call } from "./api.service.js";

//Traer todos los comentarios
export function getComments() {
  return call({ uri: "comments" });
}

//Traer comentarios por id
export function getCommentById(id) {
  return call({ uri: `comments/${id}` });
}

//Crear un comentario
export function createComment(comment) {
  return call({ uri: "comments", method: "POST", body: comment });
}

//Editar un comentario
export function updateComment(id, comment) {
  return call({ uri: `comments/${id}`, method: "PUT", body: comment });
}

//Borrar comentario
export function deleteComment(id) {
  return call({ uri: `comments/${id}`, method: "DELETE" });
}
