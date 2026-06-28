const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const filePath = path.join(__dirname, "todos.json");

// Read todos
function readTodos() {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]");
  }

  const data = fs.readFileSync(filePath, "utf8");
  return JSON.parse(data || "[]");
}

// Save todos
function saveTodos(todos) {
  fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));
}

// Home
app.get("/", (req, res) => {
  res.send("Todo API is running...");
});

// Get all todos
app.get("/todos", (req, res) => {
  res.json(readTodos());
});

// Get single todo
app.get("/todos/:id", (req, res) => {
  const todos = readTodos();

  const todo = todos.find(
    (t) => t.id === parseInt(req.params.id)
  );

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  res.json(todo);
});

// Create todo
app.post("/todos", (req, res) => {
  const todos = readTodos();

  const newTodo = {
    id: Date.now(),
    title: req.body.title,
    description: req.body.description,
    completed: false
  };

  todos.push(newTodo);
  saveTodos(todos);

  res.status(201).json(newTodo);
});

// Update todo
app.put("/todos/:id", (req, res) => {
  const todos = readTodos();

  const index = todos.findIndex(
    (t) => t.id === parseInt(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({ message: "Todo not found" });
  }

  todos[index] = {
    ...todos[index],
    ...req.body
  };

  saveTodos(todos);

  res.json(todos[index]);
});

// Delete todo
app.delete("/todos/:id", (req, res) => {
  let todos = readTodos();

  todos = todos.filter(
    (t) => t.id !== parseInt(req.params.id)
  );

  saveTodos(todos);

  res.json({ message: "Todo deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});