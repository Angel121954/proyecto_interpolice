//// Modulo para manipulación del usuario
import express from "express";
import { conexion } from "./bdatos.js";

export const ciudadano = express();

//// crud básico de ciudadanos

//// Listar todos los ciudadanos
ciudadano.get("/ciudadano/listartodos", (req, res) => {
  //// Hacer la consulta
  let sql = "SELECT * FROM ciudadano ORDER BY apellido";

  //// Ejecutar la consulta en la base de datos
  conexion.query(sql, (err, results, fields) => {
    res.send({ results });
  });
});

//// Listar por ID
ciudadano.get("/ciudadano/listarid/:id", (req, res) => {
  //// Recibimos el parametro de la consulta
  let id = req.params.id;

  //// Hacer la consulta parametrizada
  let sql = "SELECT * FROM ciudadano WHERE codigo = ?";
  //// let sql2 = `SELECT * FROM ciudadano WHERE codigo = ${id}`;

  //// Ejecutar la consulta en la base de datos
  conexion.query(sql, [id], (err, results, fields) => {
    res.status(200).send({ results });
  });
});

//// Borrar registro (borrado real)
ciudadano.delete("/ciudadano/borrarid/:id", (req, res) => {
  let id = req.params.id;
  let sql = "DELETE FROM ciudadano WHERE codigo = ?";
  conexion.query(sql, [id], (err, results, fields) => {
    res.status(200).send({ results });
  });
});

//// Crear ciudadano
ciudadano.post("/ciudadano/crear", (req, res) => {
  let datosFormulario = {
    nombre: req.body.nombre,
    apellido: req.body.apellido,
    apodo: req.body.apodo,
    fecha_nacimiento: req.body.fecha_nacimiento,
    planeta_origen: req.body.planeta_origen,
    planeta_residencia: req.body.planeta_residencia,
    foto: req.body.foto,
    codigo_qr: req.body.codigo_qr,
    estado: req.body.estado,
  };
  let sql = "INSERT INTO ciudadano SET ?";
  conexion.query(sql, [datosFormulario], (err, results, fields) => {
    res.status(200).send({ results });
  });
});

//// Editar: Recibir una payload en el body de la petición (request) y el id
ciudadano.put("/ciudadano/editar/:id", (req, res) => {
  let id = req.params.id;
  let datosFormulario = {
    nombre: req.body.nombre,
    apellido: req.body.apellido,
    apodo: req.body.apodo,
    fecha_nacimiento: req.body.fecha_nacimiento,
    planeta_origen: req.body.planeta_origen,
    planeta_residencia: req.body.planeta_residencia,
    foto: req.body.foto,
    codigo_qr: req.body.codigo_qr,
    estado: req.body.estado,
  };
  let sql = "UPDATE ciudadano SET ? WHERE codigo = ?";
  conexion.query(sql, [datosFormulario, id], (err, results, fields) => {
    res.status(200).send({ results });
  });
});
