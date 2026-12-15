import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import UserDashboard from "./pages/UserDashboard";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [role, setRole] = useState(localStorage.getItem("role") || "");
  const [page, setPage] = useState(localStorage.getItem("token") ? "dashboard" : "login");

  const handleLoginSuccess = (userRole) => {
    setToken(localStorage.getItem("token") || "");
    setRole(userRole || "");
    setPage("dashboard");
  };

  const handleLogout = () => {
    localStorage.clear();
    setToken("");
    setRole("");
    setPage("login");
  };

  // Jab Login page ke Register link par click hoga -> Register page khulega
  if (page === "register") {
    return <Register onSwitchToLogin={() => setPage("login")} />;
  }

  // Default Login page (jisme Register link pass kiya gaya hai)
  if (!token || page === "login") {
    return (
      <Login
        onLoginSuccess={handleLoginSuccess}
        onSwitchToRegister={() => setPage("register")}
      />
    );
  }

  // Role check: ADMIN -> Admin Dashboard | Otherwise -> UserDashboard
  if (role.toUpperCase() === "ADMIN") {
    return <Dashboard onLogout={handleLogout} />;
  }

  return <UserDashboard onLogout={handleLogout} />;
}