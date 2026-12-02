const pool = require("../db/pool");

async function listarProductos() {
  const r = await pool.query("SELECT * FROM productos ORDER BY id");
  return r.rows;
}

module.exports = { listarProductos };