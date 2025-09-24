const express = require("express");
const cors = require("cors");

// Routes
const medicineRoutes = require("./routes/medicineRoutes");
const supplierRoutes = require("./routes/supplierRoutes");
const purchaseRoutes = require("./routes/purchaseRoutes");
const saleRoutes = require("./routes/saleRoutes");
const returnRoutes = require("./routes/returnRoutes");
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const medicineStockRoutes = require("./routes/medicineStockRoutes")
//const purchaseRoutes = require("./routes/purchaseRoutes");
// DB
const pool = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json()); // replaces body-parser

// Routes
app.use("/api/medicines", medicineRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/purchases", purchaseRoutes);
app.use("/api/sales", saleRoutes);
app.use("/api/returns", returnRoutes);
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/medicinestock", medicineStockRoutes);
app.use("/api/purchases", purchaseRoutes);

// Server
const PORT = 4000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
