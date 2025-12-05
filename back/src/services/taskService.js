import Task from "../models/Task.js";

export const createTask = async (taskData) => {
  try {
    const task = await Task.create(taskData);
    return task;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getAllTasks = async () => {
  try {
    const tasks = await Task.find().populate("assignedTo categoryId projectId");
    return tasks;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getTaskById = async (id) => {
  try {
    const task = await Task.findById(id).populate(
      "assignedTo categoryId projectId"
    );
    if (!task) {
      throw new Error("Tarea no encontrada");
    }
    return task;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const updateTask = async (id, updateData) => {
  try {
    const task = await Task.findByIdAndUpdate(id, updateData, { new: true });
    if (!task) {
      throw new Error("Tarea no encontrada");
    }
    return task;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const deleteTask = async (id) => {
  try {
    const task = await Task.findByIdAndDelete(id);
    if (!task) {
      throw new Error("Tarea no encontrada");
    }
    return task;
  } catch (error) {
    throw new Error(error.message);
  }
};
