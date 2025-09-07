const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/proyecto_final", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Rutas
const personajesRouter = require("./routes/personajes");
app.use("/api/personajes", personajesRouter);

app.listen(4000, () => console.log("Servidor corriendo en http://localhost:4000"));
