let noteInput = document.getElementById("noteInput");
let addNoteBtn = document.getElementById("addNote");
let notesList = document.getElementById("notesList");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

displayNotes();

addNoteBtn.addEventListener("click", function () {
  let text = noteInput.value.trim();

  if (text === "") {
    alert("Please write a note");
    return;
  }

  notes.push(text);
  saveNotes();
  displayNotes();
  noteInput.value = "";
});

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function displayNotes() {
  notesList.innerHTML = "";

  notes.forEach((note, index) => {
    let div = document.createElement("div");
    div.className = "note";

    let p = document.createElement("p");
    p.textContent = note;

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", function () {
      let newNote = prompt("Edit your note:", note);
      if (newNote !== null && newNote.trim() !== "") {
        notes[index] = newNote;
        saveNotes();
        displayNotes();
      }
    });

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      notes.splice(index, 1);
      saveNotes();
      displayNotes();
    });

    div.append(p, editBtn, deleteBtn);
    notesList.appendChild(div);
  });
}
