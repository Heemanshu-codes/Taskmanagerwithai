import { useEffect, useState } from "react";

const API_BASE = "https://taskmanagerwithai.onrender.com";

export default function UserDashboard({ user, onLogout }) {
  const [myTasks, setMyTasks] = useState([]);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");
  const authHeaders = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  const fetchMyTasks = async () => {
    const res = await fetch(`${API_BASE}/api/assign/user/${user.id}`, {
      headers: authHeaders,
    });
    if (res.ok) {
      setMyTasks(await res.json());
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchMyTasks();
    }
  }, [user]);

  const handleComplete = async (assignId) => {
    const res = await fetch(`${API_BASE}/api/assign/${assignId}/complete`, {
      method: "PUT",
      headers: authHeaders,
    });

    if (res.ok) {
      setMessage("Task marked as completed!");
      setTimeout(() => setMessage(""), 3000);
      fetchMyTasks();
    }
  };

  return (
    <div className="dash-bg">
      <header className="dash-nav">
        <span className="amu-logo">TASKFLOW</span>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontSize: "0.9rem", color: "#cbd5e1" }}>
            👤 {user.name} (User)
          </span>
          <button onClick={onLogout} className="dash-logout-btn">
            Logout
          </button>
        </div>
      </header>

      <main className="dash-container">
        {message && <div className="amu-success">{message}</div>}

        <h3 className="dash-section-title">
          My Assigned Tasks ({myTasks.length})
        </h3>

        {myTasks.length === 0 ? (
          <div className="dash-card" style={{ color: "#a39eb5" }}>
            No tasks assigned to you yet.
          </div>
        ) : (
          <div className="dash-grid">
            {myTasks.map((item) => (
              <div key={item.id} className="dash-task-card">
                <div>
                  <h4>{item.task?.title}</h4>
                  <p>{item.task?.description || "No description provided."}</p>
                </div>

                <div
                  className="dash-task-actions"
                  style={{ justifyContent: "space-between", alignItems: "center" }}
                >
                  <span
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      color: item.completed ? "#6ee7b7" : "#fbbf24",
                    }}
                  >
                    {item.completed ? "Completed ✓" : "Pending"}
                  </span>

                  {!item.completed && (
                    <button
                      onClick={() => handleComplete(item.id)}
                      className="dash-btn-assign"
                    >
                      Mark Complete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}