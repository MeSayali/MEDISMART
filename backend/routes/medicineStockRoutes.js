const express = require("express");
const router = express.Router();
const { addStock, getAllStock } = require("../controllers/medicinestockController");

// Add stock
router.post("/addStock", addStock);

// Get all stock
router.get("/getAllStock", getAllStock);

module.exports = router;
