import { call } from "./api.service.js";

//Traer todos los tareas
export function getTasks() {
  return call({ uri: "tasks" });
}

//Traer tareas por id
export function getTaskById(id) {
  return call({ uri: `tasks/${id}` });
}

//Crear una tarea
export function createTask(task) {
  return call({ uri: "tasks", method: "POST", body: task });
}

//Editar una tarea
export function updateTask(id, task) {
  return call({ uri: `tasks/${id}`, method: "PUT", body: task });
}

//Borrar tarea
export function deleteTask(id) {
  return call({ uri: `tasks/${id}`, method: "DELETE" });
}
