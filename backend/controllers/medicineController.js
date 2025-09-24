const pool = require("../config/db");

// Add a new medicine
exports.addMedicine = async (req, res) => {
  try {
    const { name, category,brand, description } = req.body;
    console.log("in add medicine");
    if (!name) {
      return res.status(400).json({ message: "Medicine name is required" });
    }

    // Insert into database
    const [result] = await pool.query(
      "INSERT INTO medicines (name, category,brand, description) VALUES (?, ?, ?, ?)",
      [name, category, brand, description]
    );

    res.status(201).json({ message: "Medicine added successfully", medicineId: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add medicine", error: err.message });
  }
};

// Optional: Fetch all medicines (future use)
exports.getAllMedicines = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM medicines");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch medicines", error: err.message });
  }
};
