// ===============================
//  Cargar dotenv ANTES DE TODO
// ===============================
const dotenv = require("dotenv");
dotenv.config();

console.log("DEBUG MONGO_URI -->", process.env.MONGO_URI);

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const passport = require("passport");

// Cargar configuración de Passport
require("./config/passport.js");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(passport.initialize());

// ===============================
//   Conexión a MongoDB
// ===============================
mongoose
  .connect(process.env.MONGO_URI || process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => console.log(" Conectado a MongoDB"))
  .catch(err => console.error(" Error al conectar a MongoDB:", err));

// ===============================
//      Rutas del backend
// ===============================
app.use("/auth", require("./routes/authRoutes.js"));

// Ruta base
app.get("/", (req, res) => {
  res.send("Servidor funcionando");
});

// ===============================
//      Iniciar Servidor
// ===============================
const PORT = process.env.PORT || 4000;
app.listen(PORT, () =>
  console.log(` Servidor corriendo en puerto ${PORT}`)
);
