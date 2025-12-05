// services/authService.js
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const register = async ({ username, email, password }) => {
  // Validar existencia de email
  const emailExist = await User.findOne({ email });
  if (emailExist) throw { status: 400, message: "El email ya está registrado" };

  // Validar existencia de username
  const userExist = await User.findOne({ username });
  if (userExist)
    throw { status: 400, message: "El username ya está registrado" };

  // Encriptar contraseña
  const hashedPassword = bcrypt.hashSync(password, bcrypt.genSaltSync(10));

  // Crear usuario
  const newUser = await User.create({
    username,
    email,
    password: hashedPassword,
  });

  // Generar JWT
  const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  return {
    message: "Usuario creado correctamente",
    token,
    user: { id: newUser._id, username: newUser.username, email: newUser.email },
  };
};

const login = async ({ username, password }) => {
  const user = await User.findOne({ username });
  if (!user) throw { status: 400, message: "Usuario o contraseña incorrectos" };

  const isMatch = bcrypt.compareSync(password, user.password);
  if (!isMatch)
    throw { status: 400, message: "Usuario o contraseña incorrectos" };

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  return {
    message: "Inicio de sesión exitosa",
    token,
    user: { id: user._id, username: user.username },
  };
};

export default { register, login };
