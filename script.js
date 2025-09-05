const notes_container = document.querySelector('.notescontainer');
const create = document.querySelector('.create');

// Load saved notes when page loads
window.addEventListener("load", () => {
    let savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    savedNotes.forEach(noteText => {
        createNote(noteText);
    });
});

// Function to create a note
function createNote(text = "") {
    // Create wrapper div
    let noteDiv = document.createElement('div');
    noteDiv.className = 'note';

    // Editable text
    let inputBox = document.createElement('p');
    inputBox.setAttribute('contenteditable', 'true');
    inputBox.className = 'inputbox';
    inputBox.innerText = text;

    // Delete button
    let img = document.createElement('img');
    img.src = 'delete.png';
    img.className = 'delete';

    // Delete functionality
    img.addEventListener('click', () => {
        noteDiv.remove();
        saveNotes(); // update localStorage
    });

    // Save when user types
    inputBox.addEventListener("input", () => {
        saveNotes();
    });

    // Append everything
    noteDiv.appendChild(inputBox);
    noteDiv.appendChild(img);
    notes_container.appendChild(noteDiv);
}

// Save all notes to localStorage
function saveNotes() {
    let notes = [];
    document.querySelectorAll(".inputbox").forEach(note => {
        notes.push(note.innerText);
    });
    localStorage.setItem("notes", JSON.stringify(notes));
}

// Create new note when button clicked
create.addEventListener('click', () => {
    createNote();
    saveNotes();
});
