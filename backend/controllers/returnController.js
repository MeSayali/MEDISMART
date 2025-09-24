const db = require("../config/db");

// Record a return
exports.recordReturn = (req, res) => {
  const { medicine_id, batch_no, quantity, user_id } = req.body;

  const sqlReturn = `
    INSERT INTO returns (medicine_id, batch_no, quantity, user_id) 
    VALUES (?, ?, ?, ?)
  `;

  db.query(sqlReturn, [medicine_id, batch_no, quantity, user_id], (err, result) => {
    if (err) return res.status(500).json({ error: err });

    // Increase stock
    const sqlStockUpdate = `
      UPDATE medicine_stock 
      SET purchase_quantity = purchase_quantity + ? 
      WHERE medicine_id = ? AND batch_no = ?
    `;
    db.query(sqlStockUpdate, [quantity, medicine_id, batch_no]);

    res.json({ message: "Return recorded", returnId: result.insertId });
  });
};
