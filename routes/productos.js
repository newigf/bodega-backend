const express = require("express");
const { listarProductos } = require("../services/productosService");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    res.json(await listarProductos());
  } catch (e) {
    console.error("Error al listar productos:", e.message);
    res.status(500).json({ error: "No se pudo obtener los productos" });
  }
});

module.exports = router;