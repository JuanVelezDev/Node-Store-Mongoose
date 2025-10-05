import mongoose from "mongoose";
import dotenv from "dotenv";
import app from "./app";

dotenv.config();

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URL || "mongodb://localhost:27017/library-mongo";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log(" Conectado a MongoDB");
    app.listen(PORT, () => {
      console.log(` Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error(" Error de conexión:", err));
