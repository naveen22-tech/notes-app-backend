const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// --------------------
// ✅ API ROUTES FIRST
// --------------------
const notes = [];

app.get("/notes", (req, res) => {
  res.json(notes);
});

app.post("/notes", (req, res) => {
  const note = { id: Date.now(), ...req.body };
  notes.push(note);
  res.json(note);
});

app.put("/notes/:id", (req, res) => {
  const { id } = req.params;
  const index = notes.findIndex((n) => n.id == id);
  notes[index] = { ...notes[index], ...req.body };
  res.json(notes[index]);
});

app.delete("/notes/:id", (req, res) => {
  const { id } = req.params;
  const index = notes.findIndex((n) => n.id == id);
  notes.splice(index, 1);
  res.json({ success: true });
});

// ----------------------------
// ✅ SERVE REACT BUILD (AFTER)
// ----------------------------
app.use(express.static(path.join(__dirname, "build")));

// ----------------------------
// ✅ CATCH-ALL MUST BE LAST
// ----------------------------
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

// ----------------------------
app.listen(process.env.PORT || 3000, () => console.log("Server running on port 3000"));
