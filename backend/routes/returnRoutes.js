const express = require("express");
const router = express.Router();
const { recordReturn } = require("../controllers/returnController");

// Record a return
router.post("/add", recordReturn);

module.exports = router;
