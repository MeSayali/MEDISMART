import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PurchaseSuppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:4000/api/purchases/suppliers")
      .then(res => res.json())
      .then(data => setSuppliers(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container">
      <h2>Choose Supplier for Purchase</h2>
      <table border="1" cellPadding="8" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>Supplier ID</th>
            <th>Supplier Name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {suppliers.map(supplier => (
            <tr key={supplier.supplier_id}>
              <td>{supplier.supplier_id}</td>
              <td>{supplier.name}</td>
              <td>
                <button onClick={() => navigate(`/purchase/form/${supplier.supplier_id}`)}>
                  Purchase
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
