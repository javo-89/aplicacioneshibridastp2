import Project from "../models/Project.js";

//Crear proyecto
export const createProject = async (projectData) => {
  try {
    // Verificar si ya existe un proyecto con ese nombre
    const existing = await Project.findOne({ name: projectData.name });

    if (existing) {
      throw new Error("Ya existe un proyecto con ese nombre");
    }

    const project = await Project.create(projectData);
    return project;
  } catch (error) {
    throw new Error(error.message);
  }
};

//Obtener todos los proyectos del usuario autenticado
export const getAllProjects = async (userId) => {
  try {
    const projects = await Project.find({ userId }).populate("categories");
    return projects;
  } catch (error) {
    throw new Error(error.message);
  }
};

//Obtener un proyecto solo si pertenece al usuario
export const getProjectById = async (id, userId) => {
  try {
    const project = await Project.findOne({ _id: id, userId }).populate(
      "categories"
    );
    if (!project) {
      throw new Error("Proyecto no encontrado");
    }
    return project;
  } catch (error) {
    throw new Error(error.message);
  }
};

//Actualizar un proyecto solo si pertenece al usuario
export const updateProject = async (id, userId, updateData) => {
  try {
    const project = await Project.findOneAndUpdate(
      { _id: id, userId },
      updateData,
      { new: true }
    );
    if (!project) {
      throw new Error("Proyecto no encontrado");
    }
    return project;
  } catch (error) {
    throw new Error(error.message);
  }
};

//Borrar un proyecto solo si pertenece al usuario
export const deleteProject = async (id, userId) => {
  try {
    const project = await Project.findOneAndDelete({ _id: id, userId });
    if (!project) {
      throw new Error("Proyecto no encontrado");
    }
    return project;
  } catch (error) {
    throw new Error(error.message);
  }
};
