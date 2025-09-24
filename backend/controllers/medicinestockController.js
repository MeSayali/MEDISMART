const pool = require("../config/db");

// Add stock entry
exports.addStock = async (req, res) => {
  try {
    const { medicine_id, medicine_name, batch_no, purchase_quantity, expiry } = req.body;
    console.log(typeof(batch_no));
    console.log("in add stock");
    if (!medicine_id ||! medicine_name || !batch_no || !purchase_quantity || !expiry) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const [result] = await pool.query(
      "INSERT INTO medicine_stock (medicine_id, medicine_name, batch_no, purchase_quantity, expiry) VALUES (?, ?, ?, ?, ?)",
      [medicine_id, medicine_name, batch_no, purchase_quantity, expiry]
    );

    res.status(201).json({ message: "Stock added successfully", stockId: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add stock", error: err.message });
  }
};

// Fetch all stock
exports.getAllStock = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT s.medicine_id, s.batch_no, s.purchase_quantity, s.expiry, m.name AS medicine_name 
      FROM medicine_stock s
      JOIN medicines m ON s.medicine_id = m.medicine_id
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch stock", error: err.message });
  }
};
