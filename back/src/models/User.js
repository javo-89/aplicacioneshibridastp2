import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true, //obligatorio
      unique: true,
      lowercase: true, //lo guarda todo en minusculas
      trim: true, //borra espacios
    },
    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true, // mongoose crea el createdAt y el updatedAt automaticamente
  }
);

export default mongoose.model("User", userSchema);
