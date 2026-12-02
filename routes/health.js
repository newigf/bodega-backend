const express = require("express");
const pool = require("../db/pool");

const router = express.Router();

router.get("/", async (req, res) => {
  const inicio = Date.now();
  try {
    await pool.query("SELECT 1");
    res.json({
      estado: "ok",
      servidor: "activo",
      baseDeDatos: "conectada",
      tiempoRespuestaMs: Date.now() - inicio,
      uptimeSegundos: Math.round(process.uptime()),
      fecha: new Date().toISOString(),
    });
  } catch (e) {
    console.error("Health check falló:", e.message);
    res.status(503).json({
      estado: "error",
      servidor: "activo",
      baseDeDatos: "sin conexión",
      fecha: new Date().toISOString(),
    });
  }
});

module.exports = router;