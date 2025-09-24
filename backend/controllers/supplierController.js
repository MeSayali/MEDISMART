const pool = require("../config/db");

// Add Supplier
exports.addSupplier = async (req, res) => {
  try {
    const { name, email, contact_number, address, gst_no } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Name and Email are required" });
    }

    const [result] = await pool.query(
      "INSERT INTO suppliers (name, email, contact_number, address, gst_no) VALUES (?, ?, ?, ?, ?)",
      [name, email, contact_number, address, gst_no]
    );

    res.status(201).json({ message: "Supplier added successfully", supplier_id: result.insertId });
  } catch (err) {
    console.error("Error adding supplier:", err);
    res.status(500).json({ message: "Error adding supplier", error: err.message });
  }
};

// Get all suppliers
exports.getAllSuppliers = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM suppliers");
    res.json(rows);
  } catch (err) {
    console.error("Error fetching suppliers:", err);
    res.status(500).json({ message: "Error fetching suppliers", error: err.message });
  }
};
