//Validación para projecto
export const validateProject = (req, res, next) => {
  const { name, description, categories } = req.body;

  if (!name || typeof name !== "string") {
    return res.status(400).json({ message: "Nombre inválido" });
  }

  if (description && typeof description !== "string") {
    return res.status(400).json({ message: "Descripción inválida" });
  }

  if (categories && !Array.isArray(categories)) {
    return res
      .status(400)
      .json({ message: "Las categorías deben ser un array" });
  }

  next();
};

//Validación para tarea
export const validateTask = (req, res, next) => {
  const { title, description } = req.body;
  if (!title || typeof title !== "string") {
    return res.status(400).json({ message: "Título inválido" });
  }
  if (!description || typeof description !== "string") {
    return res.status(400).json({ message: "Descripción inválida" });
  }
  next();
};

//Validación de comentarios
export const validateComment = (req, res, next) => {
  const { content, taskId } = req.body;

  // Validar contenido
  if (!content || typeof content !== "string") {
    return res.status(400).json({ message: "Contenido inválido" });
  }

  // Validar taskId
  if (!taskId || typeof taskId !== "string") {
    return res.status(400).json({ message: "ID de tarea inválido" });
  }

  // No validamos projectId, se asigna automáticamente en el controller
  next();
};

//Validación de categorías

export const validateCategory = (req, res, next) => {
  const { name, description } = req.body;
  if (!name || typeof name !== "string") {
    return res.status(400).json({ message: "Nombre inválido" });
  }
  if (!description || typeof description !== "string") {
    return res.status(400).json({ message: "Descripción invalida" });
  }
  next();
};
