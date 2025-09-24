import { useState } from "react";

export default function AddSupplier() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [address, setAddress] = useState("");
  const [gstNo, setGstNo] = useState("");
  const [msg, setMsg] = useState("");

  const handleAddSupplier = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:4000/api/suppliers/addSupplier", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, contact_number: contactNumber, address, gst_no: gstNo }),
      });

      const data = await res.json();
      setMsg(data.message);

      if (res.ok) {
        setName("");
        setEmail("");
        setContactNumber("");
        setAddress("");
        setGstNo("");
      }
    } catch (err) {
      console.error(err);
      setMsg("Something went wrong");
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      <h2>Add Supplier</h2>
      {msg && <p>{msg}</p>}
      <form onSubmit={handleAddSupplier}>
        <label>Name:</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        <br /><br />

        <label>Email:</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <br /><br />

        <label>Contact Number:</label>
        <input type="text" value={contactNumber} onChange={(e) => setContactNumber(e.target.value)} />
        <br /><br />

        <label>Address:</label>
        <textarea value={address} onChange={(e) => setAddress(e.target.value)} />
        <br /><br />

        <label>GST No:</label>
        <input type="text" value={gstNo} onChange={(e) => setGstNo(e.target.value)} />
        <br /><br />

        <button type="submit">Add Supplier</button>
      </form>
    </div>
  );
}
