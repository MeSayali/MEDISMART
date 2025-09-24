import { useState } from "react";

export default function AddMedicine() {
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [msg, setMsg] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:4000/api/medicines/addMedicine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, category, brand, description }),
      });

      const data = await res.json();
      setMsg(data.message);

      if (res.ok) {
        setName("");
        setCategory("");
        setDescription("");
        setBrand("");
      }
    } catch (err) {
      console.error(err);
      setMsg("Something went wrong");
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      <h2>Add Medicine</h2>
      {msg && <p>{msg}</p>}
      <form onSubmit={handleAdd}>
        <label>Name:</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required /><br /><br />
        <label>Category:</label>
        <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} /><br /><br />
        <label>Brand:</label>
        <input type="text" value={brand} onChange={(e) => setBrand(e.target.value)} /><br /><br />
        <label>Description:</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} /><br /><br />
        <button type="submit">Add Medicine</button>
      </form>
    </div>
  );
}
