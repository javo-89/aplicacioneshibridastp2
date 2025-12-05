import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

//Hooks para acceder al contexto

function useAuth() {
  return useContext(AuthContext);
}

function useUser() {
  const { user } = useAuth();
  return user;
}

function useToken() {
  const { token } = useAuth();
  return token;
}

function useLogin() {
  const { onLogin } = useAuth();
  return onLogin;
}

function useLogout() {
  const { onLogout } = useAuth();
  return onLogout;
}

//Proveedor del contexto

export function AuthProvider({ children }) {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const [token, setToken] = useState(localStorage.getItem("token"));

  const onLogin = (jwt, user) => {
    localStorage.setItem("token", jwt);
    localStorage.setItem("user", JSON.stringify(user));
    setToken(jwt);
    setUser(user);
  };

  const onLogout = () => {
    localStorage.clear();
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, setUser, token, setToken, onLogin, onLogout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

//Exporto contexto y hooks

export { AuthContext, useAuth, useUser, useToken, useLogin, useLogout };
