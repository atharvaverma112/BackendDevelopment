
const noteInput = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const notesList = document.getElementById("notesList");

// Fetch and display all notes
async function displayNotes() {
    const response = await fetch("/api/notes");
    const notes = await response.json();

    notesList.innerHTML = "";

    if (notes.length === 0) {
        notesList.textContent = "No notes available. Add your first note!";
        return;
    }

    notes.forEach(note => {
        const noteElement = document.createElement("div");
        noteElement.className = "note";

        const text = document.createElement("p");
        text.textContent = note.text;

        const dateInfo = document.createElement("small");
        dateInfo.textContent =
            "Created: " + new Date(note.createdAt).toLocaleString() +
            " | Updated: " +
            (note.updatedAt
                ? new Date(note.updatedAt).toLocaleString()
                : "Not edited");

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.onclick = () => editNote(note.id);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.onclick = () => deleteNote(note.id);

        noteElement.append(text, dateInfo, editBtn, deleteBtn);
        notesList.appendChild(noteElement);
    });
}

// Add a new note
async function addNote() {
    const text = noteInput.value.trim();

    if (!text) {
        alert("Please enter a note!");
        return;
    }

    const response = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
    });

    if (!response.ok) {
        alert("Could not add note.");
        return;
    }

    noteInput.value = "";
    displayNotes();
}

// Edit an existing note
async function editNote(id) {
    const newText = prompt("Edit your note:");

    if (newText === null || !newText.trim()) return;

    const response = await fetch(`/api/notes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: newText })
    });

    if (!response.ok) {
        alert("Could not update note.");
        return;
    }

    displayNotes();
}

// Delete a note
async function deleteNote(id) {
    if (!confirm("Are you sure you want to delete this note?")) return;

    const response = await fetch(`/api/notes/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        alert("Could not delete note.");
        return;
    }

    displayNotes();
}

// Button event
addBtn.addEventListener("click", addNote);

// Display notes when page loads
displayNotes();
