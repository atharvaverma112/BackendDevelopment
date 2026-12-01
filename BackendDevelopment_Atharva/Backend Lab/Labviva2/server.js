
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static("public"));

// Persistent data location
const DATA_DIR = path.join(__dirname, "docker-data");
const DATA_FILE = path.join(DATA_DIR, "notes.json");

// Create data directory and JSON file if they do not exist
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

// Read notes from JSON file
function getNotes() {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

// Save notes to JSON file
function saveNotes(notes) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(notes, null, 2));
}

// GET: View all notes
app.get("/api/notes", (req, res) => {
    res.json(getNotes());
});

// POST: Create a note
app.post("/api/notes", (req, res) => {
    const { text } = req.body;

    if (!text || !text.trim()) {
        return res.status(400).json({ message: "Note cannot be empty" });
    }

    const notes = getNotes();

    const newNote = {
        id: Date.now().toString(),
        text: text.trim(),
        createdAt: new Date().toISOString(),
        updatedAt: null
    };

    notes.push(newNote);
    saveNotes(notes);

    res.status(201).json(newNote);
});

// PUT: Update a note
app.put("/api/notes/:id", (req, res) => {
    const notes = getNotes();
    const note = notes.find(item => item.id === req.params.id);

    if (!note) {
        return res.status(404).json({ message: "Note not found" });
    }

    const { text } = req.body;

    if (!text || !text.trim()) {
        return res.status(400).json({ message: "Note cannot be empty" });
    }

    note.text = text.trim();
    note.updatedAt = new Date().toISOString();

    saveNotes(notes);
    res.json(note);
});

// DELETE: Delete a note
app.delete("/api/notes/:id", (req, res) => {
    const notes = getNotes();
    const updatedNotes = notes.filter(item => item.id !== req.params.id);

    if (notes.length === updatedNotes.length) {
        return res.status(404).json({ message: "Note not found" });
    }

    saveNotes(updatedNotes);
    res.json({ message: "Note deleted successfully" });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Notes App running at http://localhost:${PORT}`);
});
