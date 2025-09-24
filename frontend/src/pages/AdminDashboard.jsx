import { useState } from "react";
import AddMedicine from "./AddMedicine";
import AddStock from "./AddStock";
import AddSupplier from "./AddSupplier";
import PurchaseSuppliers from "./PurchaseSuppliers"; // 👈 naya page import

export default function AdminDashboard({ user }) {
  const [activeForm, setActiveForm] = useState("medicine"); // default

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>PharmaAdmin</h2>
        <nav>
          <ul>
            <li>➕ Add Medicine</li>
            <li>🚪 Logout</li>
          </ul>
        </nav>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <header className="topbar">
          <h2>Welcome, {user?.name || "Admin"}</h2>
        </header>

        {/* Buttons to switch forms */}
        <div style={{ display: "flex", gap: "20px", margin: "20px 0" }}>
          <button
            onClick={() => setActiveForm("medicine")}
            style={{
              padding: "10px 20px",
              backgroundColor: activeForm === "medicine" ? "#007bff" : "#ccc",
              color: "#fff",
              borderRadius: "8px",
              cursor: "pointer",
              border: "none",
            }}
          >
            ➕ Add Medicine
          </button>

          <button
            onClick={() => setActiveForm("stock")}
            style={{
              padding: "10px 20px",
              backgroundColor: activeForm === "stock" ? "#28a745" : "#ccc",
              color: "#fff",
              borderRadius: "8px",
              cursor: "pointer",
              border: "none",
            }}
          >
            📦 Add Medicine Stock
          </button>

          <button
            onClick={() => setActiveForm("supplier")}
            style={{
              padding: "10px 20px",
              backgroundColor: activeForm === "supplier" ? "#ff9800" : "#ccc",
              color: "#fff",
              borderRadius: "8px",
              cursor: "pointer",
              border: "none",
            }}
          >
            🏢 Add Supplier
          </button>

          <button
            onClick={() => setActiveForm("purchase")}
            style={{
              padding: "10px 20px",
              backgroundColor: activeForm === "purchase" ? "#6f42c1" : "#ccc",
              color: "#fff",
              borderRadius: "8px",
              cursor: "pointer",
              border: "none",
            }}
          >
            🛒 Purchase
          </button>
        </div>

        {/* Show selected form */}
        {activeForm === "medicine" && <AddMedicine />}
        {activeForm === "stock" && <AddStock />}
        {activeForm === "supplier" && <AddSupplier />}
        {activeForm === "purchase" && <PurchaseSuppliers />} {/* 👈 naya form */}
      </main>
    </div>
  );
}
