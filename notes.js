const fs = require("fs");
const data=fs.readFileSync("notes.json","utf8");
let notes = JSON.parse(data);

function addNote(title, body) {
    
   const note = {
        id: Date.now(),
        title: title,
        body: body
    };  

    notes.push(note);
    fs.writeFileSync("notes.json", JSON.stringify(notes, null, 2));
    return note;
}

function listNotes() {
    return notes;
}

function deleteNote(id) {
  notes = notes.filter((note) => note.id !== id);
    fs.writeFileSync("notes.json", JSON.stringify(notes, null, 2));
    return notes;
}

module.exports = {
    addNote,
    listNotes,
    deleteNote
};