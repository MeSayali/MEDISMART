import { useState, useEffect } from "react";

export default function AddStock() {
  const [medicine_id, setMedicineId] = useState("");
  const [medicine_name, setMedicineName] = useState("");
  const [batch_no, setBatchNo] = useState("");
  const [purchase_quantity, setPurchaseQuantity] = useState("");
  const [expiry, setExpiry] = useState("");
  const [msg, setMsg] = useState("");
  const [medicines, setMedicines] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/medicines/getAllMedicines")
      .then(res => res.json())
      .then(data => setMedicines(data))
      .catch(err => console.error(err));
  }, []);

  const handleAddStock = async (e) => {
    e.preventDefault();

    const medId = parseInt(medicine_id);
    const qty = parseInt(purchase_quantity);

    if (!medId || medId <= 0) return setMsg("⚠️ Medicine ID must be a positive number");
    if (!qty || qty <= 0) return setMsg("⚠️ Purchase Quantity must be a positive number");
    if (!medicine_name.trim() || !batch_no.trim() || !expiry) return setMsg("⚠️ All fields are required");

    try {
      const res = await fetch("http://localhost:4000/api/medicinestock/addStock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          medicine_id: medId,
          medicine_name,
          batch_no,
          purchase_quantity: qty,
          expiry
        })
      });

      const data = await res.json();
      setMsg(data.message);

      if (res.ok) {
        setMedicineId(0);
        setMedicineName("");
        setBatchNo("");
        setPurchaseQuantity(0);
        setExpiry("");
      }
    } catch (err) {
      console.error(err);
      setMsg("Something went wrong");
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      <h2>Add Medicine Stock</h2>
      {msg && <p>{msg}</p>}
      <form onSubmit={handleAddStock}>
        <label>Medicine ID:</label>
        <input type="number" value={medicine_id} onChange={(e) => setMedicineId(e.target.value)} min="1" required />
        <br /><br />
        <label>Medicine Name:</label>
        <input type="text" value={medicine_name} onChange={(e) => setMedicineName(e.target.value)} required />
        <br /><br />
        <label>Batch No:</label>
        <input type="text" value={batch_no} onChange={(e) => setBatchNo(e.target.value)} required />
        <br /><br />
        <label>Purchase Quantity:</label>
        <input type="number" value={purchase_quantity} onChange={(e) => setPurchaseQuantity(e.target.value)} min="1" required />
        <br /><br />
        <label>Expiry Date:</label>
        <input type="date" value={expiry} onChange={(e) => setExpiry(e.target.value)} required />
        <br /><br />
        <button type="submit">Add Stock</button>
      </form>
    </div>
  );
}
