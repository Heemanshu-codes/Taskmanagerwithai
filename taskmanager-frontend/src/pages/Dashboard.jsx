import { useEffect, useState } from "react";

const API_BASE = "https://taskmanagerwithai.onrender.com";

export default function Dashboard({ onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedUserId, setSelectedUserId] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");
  const authHeaders = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  const fetchData = async () => {
    const [taskRes, userRes] = await Promise.all([
      fetch(`${API_BASE}/api/tasks`, { headers: authHeaders }),
      fetch(`${API_BASE}/api/users`, { headers: authHeaders }),
    ]);
    if (taskRes.ok) setTasks(await taskRes.json());
    if (userRes.ok) setUsers(await userRes.json());
  };

  useEffect(() => {
    fetchData();
  }, []);

  const showNotice = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 3000);
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_BASE}/api/tasks`, {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({ title, description }),
    });

    if (res.ok) {
      setTitle("");
      setDescription("");
      showNotice("Task added!");
      fetchData();
    }
  };

  const handleAssign = async (taskId) => {
    if (!selectedUserId) return alert("Select a user first!");
    const res = await fetch(
      `${API_BASE}/api/assign/task/${taskId}/user/${selectedUserId}`,
      { method: "POST", headers: authHeaders }
    );
    if (res.ok) showNotice(`Task #${taskId} assigned to User #${selectedUserId}!`);
  };

  const handleDelete = async (taskId) => {
    const res = await fetch(`${API_BASE}/api/tasks/${taskId}`, {
      method: "DELETE",
      headers: authHeaders,
    });
    if (res.ok) {
      showNotice("Task deleted.");
      fetchData();
    }
  };

  return (
    <div className="dash-bg">
      <header className="dash-nav">
        <span className="amu-logo">TASKFLOW • ADMIN</span>
        <button onClick={onLogout} className="dash-logout-btn">Logout</button>
      </header>

      <main className="dash-container">
        {message && <div className="amu-success">{message}</div>}

        <section className="dash-card">
          <h3>Create New Task</h3>
          <form onSubmit={handleAddTask} className="dash-form">
            <input
              className="amu-input"
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <input
              className="amu-input"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <button type="submit" className="amu-submit-btn dash-add-btn">
              Add Task
            </button>
          </form>
        </section>

        <section className="dash-card">
          <h3>Select User to Assign</h3>
          <select
            className="amu-input"
            style={{ maxWidth: 340 }}
            value={selectedUserId}
            onChange={(e) => setSelectedUserId(e.target.value)}
          >
            <option value="">-- Choose User --</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.email}) — ID: {u.id}
              </option>
            ))}
          </select>
        </section>

        <h3 className="dash-section-title">All Tasks ({tasks.length})</h3>
        {tasks.length === 0 ? (
          <div className="dash-card" style={{ color: "#a39eb5" }}>
            No tasks yet. Add your first task above.
          </div>
        ) : (
          <div className="dash-grid">
            {tasks.map((task) => (
              <div key={task.id} className="dash-task-card">
                <div>
                  <h4>{task.title}</h4>
                  <p>{task.description || "No description"}</p>
                </div>
                <div className="dash-task-actions">
                  <button onClick={() => handleAssign(task.id)} className="dash-btn-assign">
                    Assign
                  </button>
                  <button onClick={() => handleDelete(task.id)} className="dash-btn-delete">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}