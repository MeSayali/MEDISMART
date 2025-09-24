const db = require("../config/db");

// Record a sale
exports.recordSale = (req, res) => {
  const { medicine_id, batch_no, price_sold, sold_quantity, sale_date, customer_name, user_id } = req.body;

  const sqlSale = `
    INSERT INTO sales (medicine_id, batch_no, price_sold, sold_quantity, sale_date, customer_name, user_id) 
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sqlSale, [medicine_id, batch_no, price_sold, sold_quantity, sale_date, customer_name, user_id], (err, result) => {
    if (err) return res.status(500).json({ error: err });

    // Decrease stock
    const sqlStockUpdate = `
      UPDATE medicine_stock 
      SET purchase_quantity = purchase_quantity - ? 
      WHERE medicine_id = ? AND batch_no = ?
    `;
    db.query(sqlStockUpdate, [sold_quantity, medicine_id, batch_no]);

    res.json({ message: "Sale recorded", saleId: result.insertId });
  });
};
