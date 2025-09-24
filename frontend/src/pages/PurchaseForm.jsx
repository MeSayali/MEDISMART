import { useState } from "react";
import { useParams } from "react-router-dom";

export default function PurchaseForm() {
  const { supplierId } = useParams();
  const [formData, setFormData] = useState({
    supplier_id: supplierId,
    medicine_id: "",
    batch_no: "",
    purchase_date: "",
    expiry: "",
    quantity: ""
  });

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:4000/api/purchases/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      alert(data.message);
    } catch (err) {
      console.error(err);
      alert("Error submitting purchase");
    }
  };

  return (
    <div className="container">
      <h2>New Purchase (Supplier ID: {supplierId})</h2>
      <form onSubmit={handleSubmit}>
        <label>Medicine ID:</label>
        <input type="number" name="medicine_id" value={formData.medicine_id} onChange={handleChange} required />

        <label>Batch No:</label>
        <input type="text" name="batch_no" value={formData.batch_no} onChange={handleChange} required />

        <label>Purchase Date:</label>
        <input type="date" name="purchase_date" value={formData.purchase_date} onChange={handleChange} required />

        <label>Expiry Date:</label>
        <input type="date" name="expiry" value={formData.expiry} onChange={handleChange} required />

        <label>Quantity:</label>
        <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} required />

        <button type="submit">Add Purchase</button>
      </form>
    </div>
  );
}
