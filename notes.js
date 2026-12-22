const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "notes.json");

let notes = [];
if (fs.existsSync(file)) {
    notes = JSON.parse(fs.readFileSync(file, "utf8"));
}

function save(updated) {
    fs.writeFileSync(file, JSON.stringify(updated, null, 2));
    notes = updated;
}

function addNote(title, body) {
    const note = {
        id: Date.now(),
        title: title,
        body: body
    };
    save([...notes, note]);
    return note;
}

function listNotes() {
    return notes;
}

function deleteNote(id) {
    const remaining = notes.filter((note) => note.id !== id);
    if (remaining.length === notes.length) return null;
    save(remaining);
    return remaining;
}

module.exports = { addNote, listNotes, deleteNote };