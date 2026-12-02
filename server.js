const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const productosRoutes = require("./routes/productos");
const pedidosRoutes = require("./routes/pedidos");
const healthRoutes = require("./routes/health");

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("combined"));

app.get("/", (req, res) => res.send("API Bodega Online funcionando"));

app.use("/productos", productosRoutes);
app.use("/pedidos", pedidosRoutes);
app.use("/health", healthRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Servidor en puerto " + PORT));