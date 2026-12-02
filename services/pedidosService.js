const pool = require("../db/pool");

async function crearPedido({ cliente, producto_id, cantidad }) {
  const r = await pool.query(
    "INSERT INTO pedidos (cliente, producto_id, cantidad) VALUES ($1, $2, $3) RETURNING *",
    [cliente, producto_id, cantidad]
  );
  return r.rows[0];
}

module.exports = { crearPedido };
