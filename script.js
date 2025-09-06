// --- DOM ELEMENTS ---
const titleInput = document.getElementById('note-title');
const textInput = document.getElementById('note-text');
const saveBtn = document.getElementById('save-btn');
const notesList = document.getElementById('notes-list');
const searchInput = document.getElementById('search');
const themeToggle = document.getElementById('theme-toggle');
const editModal = document.getElementById('edit-modal');
const closeModal = document.getElementById('close-modal');
const editTitle = document.getElementById('edit-title');
const editText = document.getElementById('edit-text');
const updateBtn = document.getElementById('update-btn');

let notes = JSON.parse(localStorage.getItem('notes')) || [];
let editIndex = null;

// --- THEME ---
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// --- DISPLAY NOTES ---
function highlightText(text, term) {
  if (!term) return text;
  const regex = new RegExp(`(${term})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
}

function displayNotes(filter="") {
  notesList.innerHTML = "";
  notes.filter(note =>
    note.title.toLowerCase().includes(filter.toLowerCase()) ||
    note.text.toLowerCase().includes(filter.toLowerCase())
  ).forEach((note, index) => {
    const card = document.createElement('div');
    card.classList.add('note-card');
    if(note.isNew) card.classList.add('new');
    card.innerHTML = `
      <h3>${highlightText(note.title, filter)}</h3>
      <p>${highlightText(note.text, filter)}</p>
      <small>${note.date}</small><br>
      <button onclick="openEditModal(${index})">✏️</button>
      <button onclick="deleteNote(${index})">🗑️</button>
    `;
    notesList.appendChild(card);
    if(note.isNew){
      card.addEventListener('animationend', () => {
        card.classList.remove('new');
        delete note.isNew;
      });
    }
  });
  localStorage.setItem('notes', JSON.stringify(notes));
}

// --- SAVE NOTE ---
saveBtn.addEventListener('click', saveNote);
function saveNote() {
  const title = titleInput.value.trim();
  const text = textInput.value.trim();
  if(title || text){
    notes.push({title, text, date: new Date().toLocaleString(), isNew:true});
    displayNotes(searchInput.value);
    titleInput.value = "";
    textInput.value = "";
  }
}

// --- AUTO SAVE DISABLED ---
// Removed auto-save event listeners on input

// --- SEARCH NOTES ---
searchInput.addEventListener('input', () => {
  displayNotes(searchInput.value);
});

// --- EDIT MODAL ---
function openEditModal(index){
  editIndex = index;
  editTitle.value = notes[index].title;
  editText.value = notes[index].text;
  editModal.style.display = 'flex';
}

closeModal.addEventListener('click', () => {
  editModal.style.display = 'none';
});

updateBtn.addEventListener('click', () => {
  notes[editIndex].title = editTitle.value;
  notes[editIndex].text = editText.value;
  notes[editIndex].date = new Date().toLocaleString();
  displayNotes(searchInput.value);
  editModal.style.display = 'none';
});

// --- DELETE NOTE ---
function deleteNote(index){
  if(confirm('Are you sure you want to delete this note?')){
    notes.splice(index,1);
    displayNotes(searchInput.value);
  }
}

// --- INITIAL DISPLAY ---
displayNotes();

