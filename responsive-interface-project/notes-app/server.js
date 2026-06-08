const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static("public"));

const NOTES_FILE = path.join(__dirname, "data", "notes.json");

// Read Notes
function getNotes() {
  try {
    return JSON.parse(fs.readFileSync(NOTES_FILE, "utf8"));
  } catch {
    return [];
  }
}

// Save Notes
function saveNotes(notes) {
  fs.writeFileSync(
    NOTES_FILE,
    JSON.stringify(notes, null, 2)
  );
}

// GET ALL NOTES
app.get("/api/notes", (req, res) => {
  res.json(getNotes());
});

// CREATE NOTE
app.post("/api/notes", (req, res) => {
  const notes = getNotes();

  const newNote = {
    id: Date.now(),
    text: req.body.text
  };

  notes.push(newNote);

  saveNotes(notes);

  res.status(201).json(newNote);
});

// DELETE NOTE
app.delete("/api/notes/:id", (req, res) => {
  const notes = getNotes();

  const filtered = notes.filter(
    note => note.id != req.params.id
  );

  saveNotes(filtered);

  res.json({
    message: "Deleted"
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});