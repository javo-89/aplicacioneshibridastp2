//Este archivo es para testear el middleware verifyToken, osea verificar que la autenticación con jwt funciona. Entonces crearemos un endpoint protegido como ejemplo.

import { Router } from "express";
import { verifyToken } from "../middleware/authMiddleware.js";

console.log("Test routes cargadas");
const router = Router();

//Endpoint protegido

router.get("/protected", verifyToken, (req, res) => {
  res.json({ message: "Accediste a una ruta privada", userId: req.user.id });
});

export default router;

//hay que conectarlo en server.js(solo para pruebas)
