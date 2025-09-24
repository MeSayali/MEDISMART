import { useState } from "react";
import LoginPage from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import StaffDashboard from "./pages/StaffDashboard";
import Register from "./pages/Register";
import PurchaseForm from "./pages/PurchaseForm";
import PurchaseSuppliers from "./pages/PurchaseSuppliers";

function App() {
  const [user, setUser] = useState(null);      // will hold role info after login
  const [showRegister, setShowRegister] = useState(false); // toggle register/login

  // This will be called after successful login
  const handleLogin = (userData) => {
    setUser(userData);
  };
  <LoginPage/>
  //<Register/>
  // Flow: 
  // If not logged in → either show Login or Register
  // If logged in and role is admin → show Admin dashboard
  // If logged in and role is staff → show Staff dashboard
  if (!user) {
    return showRegister ? (
      <Register />
    ) : (
      <LoginPage onLogin={handleLogin} />
    );
  }

  if (user.role === "admin") {
    return <AdminDashboard user={user} />;
  } else if (user.role === "staff") {
    return <StaffDashboard user={user} />;
  }

  return <div>Unauthorized Role</div>;
}

export default App;
