
import React, { useEffect, useState } from "react";
import "./app.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEmployees = async () => {
    try {
      setError("");
      const response = await fetch("/api/employees");

      if (!response.ok) {
        throw new Error("Unable to fetch employees");
      }

      const data = await response.json();
      setEmployees(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const addEmployee = async (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    try {
      const response = await fetch("/api/employees", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name })
      });

      if (!response.ok) {
        throw new Error("Unable to add employee");
      }

      setName("");
      fetchEmployees();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Company Portal</h1>
          <p>Employee Management Dashboard</p>
        </div>
        <span className="status">● System Online</span>
      </header>

      <main className="container">
        <section className="welcome">
          <h2>Welcome to Dashboard</h2>
          <p>Manage your company employees in one place.</p>
        </section>

        <section className="stats">
          <div className="stat-card">
            <span>Total Employees</span>
            <h2>{employees.length}</h2>
          </div>

          <div className="stat-card">
            <span>Database</span>
            <h2>MySQL</h2>
          </div>

          <div className="stat-card">
            <span>Backend</span>
            <h2>Node.js</h2>
          </div>
        </section>

        <section className="employee-section">
          <h2>Employees</h2>

          <form onSubmit={addEmployee} className="employee-form">
            <input
              type="text"
              placeholder="Enter employee name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <button type="submit">Add Employee</button>
          </form>

          {loading && <p>Loading employees...</p>}
          {error && <p className="error">{error}</p>}

          {!loading && (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Employee Name</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee.id}>
                      <td>#{employee.id}</td>
                      <td>{employee.name}</td>
                      <td>
                        <span className="active">
                          Active
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {employees.length === 0 && !error && (
                <p>No employees found.</p>
              )}
            </div>
          )}
        </section>
      </main>

      <footer>
        Company Employee Management System
      </footer>
    </div>
  );
}

export default App;

