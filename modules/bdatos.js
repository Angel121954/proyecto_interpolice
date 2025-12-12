//// Modulo para conexión a la base de datos
import mysql from "mysql2";

let conexion;
try {
  conexion = mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "proyecto_interpolice",
    port: "3306",
  });
  // console.log(`Conexión exitosa`);
} catch (error) {
  console.log(`Ha ocurrido un error en la conexión: ${error.message}`); //// Message trae el texto de la bd, especifico
}
export { conexion };
