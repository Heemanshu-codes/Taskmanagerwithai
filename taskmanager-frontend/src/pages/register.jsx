import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

export default function Register({ onSwitchToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });

      if (res.ok) {
        alert("Account created! Now please log in.");
        onSwitchToLogin();
      } else {
        setError("Registration failed! Email may already exist.");
      }
    } catch {
      setError("Cannot connect to backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="amu-outer-bg">
      <div className="amu-container">
        {/* Left Visual Panel */}
        <div className="amu-left-panel">
          <div className="amu-top-bar">
            <span className="amu-logo">TASKFLOW</span>
            <button type="button" className="amu-back-btn" onClick={onSwitchToLogin}>
              Log in →
            </button>
          </div>
          <div className="amu-tagline">
            <h3>Organizing Tasks,<br />Powering Productivity</h3>
            <div className="amu-dots">
              <span className="amu-dot"></span>
              <span className="amu-dot active"></span>
              <span className="amu-dot"></span>
            </div>
          </div>
        </div>

        {/* Right Register Form Panel */}
        <div className="amu-right-panel">
          <h2>Create an account</h2>
          <p className="amu-subtext">
            Already have an account?{" "}
            <button type="button" className="amu-link" onClick={onSwitchToLogin}>
              Log in
            </button>
          </p>

          {error && <div className="amu-error">{error}</div>}

          <form onSubmit={handleRegister}>
            <div className="amu-field-group">
              <input
                type="text"
                className="amu-input"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="amu-field-group">
              <input
                type="email"
                className="amu-input"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="amu-field-group">
              <div className="amu-pass-box">
                <input
                  type={showPassword ? "text" : "password"}
                  className="amu-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="amu-eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "🙈" : "👁"}
                </button>
              </div>
            </div>

            <div className="amu-divider">
              <span>Select Account Role</span>
            </div>

            <div className="amu-role-row" style={{ marginBottom: 18 }}>
              <button
                type="button"
                className={`amu-role-btn ${role === "USER" ? "active" : ""}`}
                onClick={() => setRole("USER")}
              >
                👤 User
              </button>
              <button
                type="button"
                className={`amu-role-btn ${role === "ADMIN" ? "active" : ""}`}
                onClick={() => setRole("ADMIN")}
              >
                🛡️ Admin
              </button>
            </div>

            <button type="submit" className="amu-submit-btn" disabled={loading}>
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}