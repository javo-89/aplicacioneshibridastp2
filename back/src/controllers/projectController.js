import {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from "../services/projectService.js";

export const createProjectController = async (req, res) => {
  try {
    const userId = req.user.id;
    const projectData = { ...req.body, userId }; //todas las propiedades con sus valores del objeto req.body las copia dentro de un nuevo objeto projectData agregando userId como nueva propiedad

    const newProject = await createProject(projectData);
    res.status(201).json(newProject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener todos los proyectos del usuario autenticado
export const getAllProjectsController = async (req, res) => {
  try {
    const userId = req.user.id; //petición del front
    const projects = await getAllProjects(userId); //llama al service para obtener la información
    res.status(200).json(projects); //respuesta al front
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener un proyecto del usuario
export const getProjectByIdController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const project = await getProjectById(id, userId);
    res.status(200).json(project);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

// Actualizar un proyecto del usuario
export const updateProjectController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const updateData = req.body;

    const updatedProject = await updateProject(id, userId, updateData);
    res.status(200).json(updatedProject);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

// Borrar un proyecto del usuario
export const deleteProjectController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const deletedProject = await deleteProject(id, userId);
    res.status(200).json({ message: "Proyecto eliminado", deletedProject });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};
