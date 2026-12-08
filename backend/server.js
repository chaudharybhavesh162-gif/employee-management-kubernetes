
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "Backend is running" });
});

// Get all employees
app.get("/employees", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM employees"
    );

    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database error" });
  }
});

// Get employee by ID
app.get("/employees/:id", async (req, res) => {
  try {
    const [rows] = await db.execute(
      "SELECT * FROM employees WHERE id = ?",
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database error" });
  }
});

// Add new employee
app.post("/employees", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Employee name is required"
      });
    }

    const [result] = await db.execute(
      "INSERT INTO employees (name) VALUES (?)",
      [name.trim()]
    );

    res.status(201).json({
      message: "Employee added successfully",
      id: result.insertId,
      name: name.trim()
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database error" });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on port ${PORT}`);
});

