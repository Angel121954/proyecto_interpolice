//// API REST: GET, POST, PUT, DELETE = express
//// Importamos la librería express
import express from "express"; //// ES6
import cors from "cors";
import { ciudadano } from "./modules/ciudadano.js";
import { usuario } from "./modules/usuario.js";
//// Instanciamos la librería en un objeto app
const app = express();
app.use(express.json());
app.use(cors());
const port = 3000;

//// Primer recurso o endpoint
app.get("/", (req, res) => {
  res.status(200).send("API encendida");
});

app.use("/", ciudadano);
app.use("/", usuario);

//// Encendemos el servicio, prendemos la API
app.listen(port, () => {
  console.log(`Servidor corriendo en: ${port}`);
});
