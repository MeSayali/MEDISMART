const express = require("express");
const router = express.Router();
const { recordSale } = require("../controllers/saleController");

// Record a sale
router.post("/add", recordSale);

module.exports = router;
