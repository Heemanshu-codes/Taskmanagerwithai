import { useState } from "react";

export default function Login({ onLoginSuccess, onSwitchToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("https://taskmanagerwithai.onrender.com/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role || "USER");
        if (data.id) localStorage.setItem("userId", data.id);
        if (data.name) localStorage.setItem("userName", data.name);
        onLoginSuccess(data.role);
      } else {
        setError("Invalid email or password!");
      }
    } catch {
      setError("Cannot connect to backend server.");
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
            <button type="button" className="amu-back-btn" onClick={onSwitchToRegister}>
              Create account →
            </button>
          </div>
          <div className="amu-tagline">
            <h3>Organizing Tasks,<br />Powering Productivity</h3>
            <div className="amu-dots">
              <span className="amu-dot active"></span>
              <span className="amu-dot"></span>
              <span className="amu-dot"></span>
            </div>
          </div>
        </div>

        {/* Right Login Form Panel */}
        <div className="amu-right-panel">
          <h2>Welcome back</h2>
          <p className="amu-subtext">
            Don't have an account?{" "}
            <button type="button" className="amu-link" onClick={onSwitchToRegister}>
              Create an account
            </button>
          </p>

          {error && <div className="amu-error">{error}</div>}

          <form onSubmit={handleLogin}>
            <div className="amu-field-group">
              <input
                type="email"
                className="amu-input"
                placeholder="Email (e.g. rahul@gmail.com)"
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

            <button
              type="submit"
              className="amu-submit-btn"
              style={{ marginTop: 10 }}
              disabled={loading}
            >
              {loading ? "Logging in..." : "Log in"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}