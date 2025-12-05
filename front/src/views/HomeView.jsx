import { useState, useEffect } from "react";
import { authLogin } from "../services/auth.service.js";
import { getProjects } from "../services/project.service.js";

export default function HomeView() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [errorLogin, setErrorLogin] = useState("");
  const [projects, setProjects] = useState([]);

  // Manejar login
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await authLogin({ username, password });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        localStorage.setItem("token", data.token);
        setErrorLogin("");
      } else {
        throw new Error("Usuario o contraseña incorrectos");
      }
    } catch (err) {
      setErrorLogin(err.message);
    }
  };

  // Traer proyectos solo si hay usuario logueado
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await getProjects();
        if (res.ok) {
          const data = await res.json();
          console.log("Proyectos traídos:", data);
          setProjects(data);
        } else {
          console.log("Error al traer proyectos");
        }
      } catch (err) {
        console.log(err);
      }
    };
    if (user) fetchProjects();
  }, [user]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      {!user ? (
        <div className="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-sm">
          <h2 className="text-3xl font-extrabold text-gray-800 mb-6 text-center">
            Iniciar Sesión
          </h2>
          {errorLogin && (
            <p className="text-red-500 text-center mb-4 font-medium">
              {errorLogin}
            </p>
          )}
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Usuario
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="usuario"
                className="w-full px-5 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm placeholder-gray-400"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="********"
                className="w-full px-5 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm placeholder-gray-400"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-500 text-white font-bold py-3 rounded-xl shadow-md hover:bg-indigo-600 transition-all duration-300"
            >
              Ingresar
            </button>
          </form>
          <p className="mt-6 text-center text-gray-500">
            ¿No tenés cuenta?{" "}
            <a
              href="/register"
              className="text-indigo-500 font-semibold hover:underline"
            >
              Registrate
            </a>
          </p>
        </div>
      ) : (
        <div className="w-full max-w-4xl">
          <div className="bg-white rounded-2xl shadow-2xl p-10 mb-6 text-center">
            <h2 className="text-3xl font-bold text-gray-800">
              Hola, {user.username} 🎉
            </h2>
            <p className="mt-4 text-gray-500">Login exitoso</p>
          </div>
          <div className="bg-white rounded-2xl shadow-2xl p-6 overflow-x-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Tus Proyectos
            </h3>
            {projects.length > 0 ? (
              <table className="w-full table-auto border-collapse border border-gray-200">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-4 py-2">Nombre</th>
                    <th className="border border-gray-300 px-4 py-2">
                      Descripción
                    </th>
                    <th className="border border-gray-300 px-4 py-2">
                      Fecha de creación
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((p) => (
                    <tr key={p._id} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2">
                        {p.name}
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        {p.description}
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        {new Date(p.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="text-gray-500">No hay proyectos para mostrar</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
