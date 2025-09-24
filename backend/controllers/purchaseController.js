const pool = require("../config/db");

// ✅ Get all suppliers
const getSuppliersForPurchase = async (req, res) => {
  try {
    const [suppliers] = await pool.query("SELECT supplier_id, name FROM suppliers");
    res.json(suppliers);
  } catch (err) {
    console.error("Error fetching suppliers:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Create new purchase
const createPurchase = async (req, res) => {
  try {
    const { supplier_id, medicine_id, batch_no, purchase_date, expiry, quantity } = req.body;

    if (!supplier_id || !medicine_id || !batch_no || !purchase_date || !expiry || !quantity) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const sql = `
      INSERT INTO purchases (supplier_id, medicine_id, batch_no, purchase_date, expiry, quantity)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    await pool.query(sql, [supplier_id, medicine_id, batch_no, purchase_date, expiry, quantity]);

    res.status(201).json({ message: "Purchase added successfully" });
  } catch (err) {
    console.error("Error creating purchase:", err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getSuppliersForPurchase, createPurchase };
