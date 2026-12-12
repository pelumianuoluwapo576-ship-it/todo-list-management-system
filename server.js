
const express = require("express");

const app = express();
app.use(express.json());

let tasks = [];
let nextId = 1;

// Welcome route
app.get("/", (req, res) => {
  res.send("Welcome to the To-Do List Management System");
});

// Get all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// Add a new task
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({
      message: "Task title is required"
    });
  }

  const task = {
    id: nextId++,
    title: title,
    completed: false
  };

  tasks.push(task);
  res.status(201).json(task);
});

// Update a task
app.put("/tasks/:id", (req, res) => {
  const task = tasks.find(
    t => t.id === Number(req.params.id)
  );

  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  task.title = req.body.title || task.title;

  if (typeof req.body.completed === "boolean") {
    task.completed = req.body.completed;
  }

  res.json(task);
});

// Delete a task
app.delete("/tasks/:id", (req, res) => {
  const initialLength = tasks.length;

  tasks = tasks.filter(
    t => t.id !== Number(req.params.id)
  );

  if (tasks.length === initialLength) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  res.json({
    message: "Task deleted successfully"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
