const API = "http://localhost:3000/notes";

async function loadNotes() {
    const res = await fetch(API);
    const notes = await res.json();
    const container = document.getElementById("notesContainer");
    container.innerHTML = "";

    notes.forEach(note => {
        const div = document.createElement("div");
        div.className = "note";
        div.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <button onclick="deleteNotes('${note._id}')">Delete</button>
        `;
        container.appendChild(div);
    });
}

async function addNote() {
    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content })
    });

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
    loadNotes();
}

async function deleteNotes(id) {
    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });
    loadNotes();
}

loadNotes();