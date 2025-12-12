//// Modulo para manipulación del usuario
import express from "express";
import { conexion } from "./bdatos.js";

export const usuario = express();

//// crud básico de usuarios

//// Listar todos los usuarios
usuario.get("/usuario/listartodos", (req, res) => {
  let sql = "SELECT * FROM usuario ORDER BY apellido_usuario";
  conexion.query(sql, (err, results, fields) => {
    res.send({ results });
  });
});

//// Listar por ID
usuario.get("/usuario/listarid/:id", (req, res) => {
  let id = req.params.id;
  let sql = "SELECT * FROM usuario WHERE id_usuario = ?";
  conexion.query(sql, [id], (err, results, fields) => {
    res.status(200).send({ results });
  });
});

//// Borrar registro (borrado real)
usuario.delete("/usuario/borrarid/:id", (req, res) => {
  let id = req.params.id;
  let sql = "DELETE FROM usuario WHERE id_usuario = ?";
  conexion.query(sql, [id], (err, results, fields) => {
    res.status(200).send({ results });
  });
});

//// Crear usuario
usuario.post("/usuario/crear", (req, res) => {
  let datosFormulario = {
    nombre_usuario: req.body.nombre_usuario,
    apellido_usuario: req.body.apellido_usuario,
    correo_usuario: req.body.correo_usuario,
    contrasena_usuario: req.body.contrasena_usuario,
    avatar_usuario: req.body.avatar_usuario,
    rol_usuario: req.body.rol_usuario,
  };
  let sql = "INSERT INTO usuario SET ?";
  conexion.query(sql, [datosFormulario], (err, results, fields) => {
    res.status(200).send({ results });
  });
});

//// Editar: Recibir una payload en el body de la petición (request) y el id
usuario.put("/usuario/editar/:id", (req, res) => {
  let id = req.params.id;
  let datosFormulario = {
    nombre_usuario: req.body.nombre_usuario,
    apellido_usuario: req.body.apellido_usuario,
    correo_usuario: req.body.correo_usuario,
    contrasena_usuario: req.body.contrasena_usuario,
    avatar_usuario: req.body.avatar_usuario,
    rol_usuario: req.body.rol_usuario,
  };
  let sql = "UPDATE usuario SET ? WHERE id_usuario = ?";
  conexion.query(sql, [datosFormulario, id], (err, results, fields) => {
    res.status(200).send({ results });
  });
});
