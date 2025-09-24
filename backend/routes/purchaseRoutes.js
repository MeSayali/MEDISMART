const express = require("express");
const router = express.Router();
const { getSuppliersForPurchase, createPurchase } = require("../controllers/purchaseController");

// Get all suppliers
router.get("/suppliers", getSuppliersForPurchase);

// Add a purchase
router.post("/add", createPurchase);

module.exports = router;
