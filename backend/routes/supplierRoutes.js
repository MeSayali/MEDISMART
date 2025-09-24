const express = require("express");
const { addSupplier, getAllSuppliers } = require("../controllers/supplierController");

const router = express.Router();

router.post("/addSupplier", addSupplier);
router.get("/getAllSuppliers", getAllSuppliers);

module.exports = router;
