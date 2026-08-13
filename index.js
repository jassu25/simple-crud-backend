const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let items = []; // Simple in-memory storage

// GET all items
app.get("/items", (req, res) => {
  res.json(items);
});

// POST a new item
app.post("/items", (req, res) => {
  const { name } = req.body;

  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ message: "Name is required" });
  }

  const newItem = { id: Date.now(), name: name.trim() };
  items.push(newItem);
  res.status(201).json(newItem);
});

// UPDATE an item
app.patch("/items/:id", (req, res) => {
  const targetId = Number(req.params.id);
  const item = items.find((i) => i.id === targetId);

  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }

  if (!req.body.name || !req.body.name.trim()) {
    return res.status(400).json({ message: "New name is required" });
  }

  item.name = req.body.name.trim();
  res.json(item);
});

// DELETE an item
app.delete("/items/:id", (req, res) => {
  const targetId = Number(req.params.id);
  const itemExists = items.some((i) => i.id === targetId);

  if (!itemExists) {
    return res.status(404).json({ message: "Item not found" });
  }

  items = items.filter((i) => i.id !== targetId);
  res.json({ message: "Item deleted" });
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));