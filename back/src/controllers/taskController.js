import * as TaskService from "../services/taskService.js";

//Crear tarea

export const createTask = async (req, res) => {
  try {
    const task = await TaskService.createTask(req.body);
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//obtener todas las tareas

export const getAllTasks = async (req, res) => {
  try {
    const tasks = await TaskService.getAllTasks();
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Obtener tarea por ID

export const getTaskById = async (req, res) => {
  try {
    const task = await TaskService.getTaskById(req.params.id);
    res.status(200).json(task);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

//Actualizar tarea

export const updateTask = async (req, res) => {
  try {
    const task = await TaskService.updateTask(req.params.id, req.body);
    res.status(200).json(task);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

//Eliminar tarea
export const deleteTask = async (req, res) => {
  try {
    const task = await TaskService.deleteTask(req.params.id);
    res.status(200).json({ message: "Tarea eliminada", task });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};
