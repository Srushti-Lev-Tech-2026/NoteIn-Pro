// ==========================
// ELEMENT SELECTION
// ==========================
let CreateButton = document.querySelector(".Create-btn");
let CloseButton = document.querySelector(".close-btn");
let PopupOverlay = document.querySelector(".popup-overlay");
let SaveButton = document.querySelector(".Save-btn");
let TitleInput = document.getElementById("title");
let MessageInput = document.getElementById("message");
let displaySection = document.querySelector(".display");
let currentNoteId = null;


// ==========================
// MODAL OPEN / CLOSE
// ==========================
CreateButton.addEventListener("click", () => {
    PopupOverlay.style.display = "flex";
});

CloseButton.addEventListener("click", () => {
    PopupOverlay.style.display = "none";
    currentNoteId = null;
    SaveButton.textContent = "Save";
});


// ==========================
// LOAD NOTES FROM LOCALSTORAGE
// ==========================
let notesList = localStorage.getItem("notes");
notesList = notesList ? JSON.parse(notesList) : [];


// ==========================
// SAVE NOTE
// ==========================
SaveButton.addEventListener("click", () => {
    let title = TitleInput.value.trim();
    let message = MessageInput.value.trim();

    if (!title) {
        alert("Title cannot be empty");
        return;
    }
    if (!message) {
        alert("Message cannot be empty");
        return;
    }

    // let note = {
    //     id: Date.now(),
    //     title,
    //     message,
    //     timestamp: new Date().toLocaleString()
    // };
    if (currentNoteId === null) {
    // CREATE MODE
        let note = {
            id: Date.now(),
            title,
            message,
            timestamp: new Date().toLocaleString()
        };
        notesList.push(note);
    } else {
        // EDIT MODE
        notesList = notesList.map(note =>
            note.id === currentNoteId
                ? { ...note, title, message, timestamp: new Date().toLocaleString() }
                : note
        );
        currentNoteId = null;
    }
    
    localStorage.setItem("notes", JSON.stringify(notesList));
    renderNotes();
    PopupOverlay.style.display = "none";
    TitleInput.value = "";
    MessageInput.value = "";
    SaveButton.textContent = "Save";

    
});


// ==========================
// RENDER NOTES
// ==========================
function renderNotes() {
    displaySection.innerHTML = "";

    if (notesList.length === 0) {
        displaySection.innerHTML = "<h3>No notes yet</h3>";
        return;
    }

    notesList.forEach(note => {
        let noteDiv = document.createElement("div");
        noteDiv.className = "note";

        noteDiv.innerHTML = `
            <div class="note-actions">
                <button class="menu-btn">⋮</button>
                <div class="menu">
                    <button class="edit-btn">Edit</button>
                    <button class="delete-btn" data-id="${note.id}">Delete</button>
                </div>
            </div>

            <h3>${note.title}</h3>
            <p>${note.message}</p>
            <small>${note.timestamp}</small>
        `;

        displaySection.appendChild(noteDiv);
    });
}


// ==========================
// MENU TOGGLE (3-DOT MENU)
// ==========================
displaySection.addEventListener("click", (e) => {
    let menuBtn = e.target.closest(".menu-btn");

    
    document.querySelectorAll(".menu").forEach(menu => {
        menu.style.display = "none";
    });

    
    if (menuBtn) {
        let menu = menuBtn.nextElementSibling;
        if (menu) {
            menu.style.display = "block";
        }
    }
});

// close menu when clicking outside
document.addEventListener("click", (e) => {
    if (!e.target.closest(".note-actions")) {
        document.querySelectorAll(".menu").forEach(menu => {
            menu.style.display = "none";
        });
    }
});


// ==========================
// DELETE NOTE
// ==========================
displaySection.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
        let noteId = Number(e.target.dataset.id);

        if (confirm("Are you sure you want to delete this note?")) {
            deleteNote(noteId);
        }
    }
});

function deleteNote(id) {
    notesList = notesList.filter(note => note.id !== id);
    localStorage.setItem("notes", JSON.stringify(notesList));
    renderNotes();
}

// ==========================
// EDIT NOTE
// ==========================
displaySection.addEventListener("click",(e)=>{
    if(e.target.classList.contains("edit-btn")){
        let noteDiv = e.target.closest(".note");
        let noteId = Number(noteDiv.querySelector(".delete-btn").dataset.id);
        let noteToEdit = notesList.find(note => note.id === noteId);

        if (!noteToEdit) return;

        TitleInput.value = noteToEdit.title;
        MessageInput.value = noteToEdit.message;

        currentNoteId = noteId;
        SaveButton.textContent = "Update";
        PopupOverlay.style.display = "flex";
    }
})

// ==========================
// INITIAL RENDER
// ==========================
renderNotes();
