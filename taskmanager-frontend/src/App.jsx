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
    setRole(userRole || localStorage.getItem("role") || "USER");
    setPage("dashboard");
  };

  const handleLogout = () => {
    localStorage.clear();
    setToken("");
    setRole("");
    setPage("login");
  };

  if (page === "register") {
    return <Register onSwitchToLogin={() => setPage("login")} />;
  }

  if (!token || page === "login") {
    return (
      <Login
        onLoginSuccess={handleLoginSuccess}
        onSwitchToRegister={() => setPage("register")}
      />
    );
  }

  if (role.toUpperCase() === "ADMIN") {
    return <Dashboard onLogout={handleLogout} />;
  }

  return (
    <UserDashboard
      user={{
        id: localStorage.getItem("userId"),
        name: localStorage.getItem("userName") || "User",
      }}
      onLogout={handleLogout}
    />
  );
}