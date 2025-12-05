import { call } from "./api.service.js";

//Traer todos los proyectos
export function getProjects() {
  return call({ uri: "projects" });
}

//Traer proyectos por id
export function getProjectById(id) {
  return call({ uri: `projects/${id}` });
}

//Crear un proyecto
export function createProject(project) {
  return call({ uri: "projects", method: "POST", body: project });
}

//Editar un proyecto
export function updateProject(id, project) {
  return call({ uri: `projects/${id}`, method: "PUT", body: project });
}

//Borrar proyecto
export function deleteProject(id) {
  return call({ uri: `projects/${id}`, method: "DELETE" });
}
