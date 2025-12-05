import { useEffect, useState } from "react";
import { getProjects, getProjectById } from "../services/project.service.js";

export function useProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errores, setErrores] = useState("");

  useEffect(() => {
    getProjects()
      .then((res) => {
        if (!res.ok) {
          throw new Error("No se pueden obtener los proyectos");
        }
        return res.json();
      })
      .then((data) => setProjects(data))
      .catch((err) => setErrores(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { projects, loading, errores };
}

export function useProjectById(id) {
  const [project, setProject] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errores, setErrores] = useState("");

  useEffect(() => {
    getProjectById(id)
      .then((res) => {
        if (!res.ok) {
          throw new Error("No se puede obtener el proyecto");
        }
        return res.json();
      })
      .then((data) => setProject(data))
      .catch((err) => setErrores(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  return { project, loading, errores };
}
