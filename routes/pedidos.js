const express = require("express");
const { crearPedido } = require("../services/pedidosService");

const router = express.Router();

router.post("/", async (req, res) => {
  const { cliente, producto_id, cantidad } = req.body;

  if (!cliente || !producto_id || !cantidad || cantidad < 1) {
    return res.status(400).json({ error: "Datos del pedido incompletos" });
  }

  try {
    res.status(201).json(await crearPedido({ cliente, producto_id, cantidad }));
  } catch (e) {
    console.error("Error al crear pedido:", e.message);
    res.status(500).json({ error: "No se pudo guardar el pedido" });
  }
});

module.exports = router;