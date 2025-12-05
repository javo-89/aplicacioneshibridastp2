import jwt from "jsonwebtoken";

//Middleware para proteger rutas privadas

export const verifyToken = (req, res, next) => {
  try {
    //obtener token desde los headers
    //Authorization:Bearer<token>
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "No token provided" });
    }

    //Extraer solo el token
    const token = authHeader.split(" ")[1]; //"Bearer <token>" authHeader.split(" ") separa la cadena en un array usuando el espacio

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    //verificar token

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Guardar la información del usuario del token
    // req.user contiene todo el payload (aca esta toda la información del usuario, jwt
    // se compone de tres partes,Header, Payload y Signature) del token
    // req.userId permite acceder directamente al ID del usuario autenticado

    req.user = decoded;
    req.userId = decoded.id;

    //Continuar con la siguiente función
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
