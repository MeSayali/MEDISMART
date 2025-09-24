const express = require("express");
const router = express.Router();
const { addMedicine, getAllMedicines } = require("../controllers/medicineController");

// Add a new medicine
router.post("/addMedicine", addMedicine);

// Get stock for a medicine
router.get("/getAllMedicines", getAllMedicines);

module.exports = router;
