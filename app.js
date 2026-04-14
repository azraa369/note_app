const authSection = document.getElementById("auth-section");
const appSection = document.getElementById("app-section");
const authTitle = document.getElementById("auth-title");
const authForm = document.getElementById("auth-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const authError = document.getElementById("auth-error");
const toggleAuthButton = document.getElementById("toggle-auth");
const welcomeText = document.getElementById("welcome-text");
const logoutButton = document.getElementById("logout-button");
const noteForm = document.getElementById("note-form");
const notesList = document.getElementById("notes-list");

let mode = "login";
let currentUser = null;

function getUsers() {
  return JSON.parse(localStorage.getItem("noteapp_users") || "[]");
}

function saveUsers(users) {
  localStorage.setItem("noteapp_users", JSON.stringify(users));
}

function getNotes(email) {
  return JSON.parse(localStorage.getItem(`noteapp_notes_${email}`) || "[]");
}

function saveNotes(email, notes) {
  localStorage.setItem(`noteapp_notes_${email}`, JSON.stringify(notes));
}

function renderNotes() {
  if (!currentUser) return;

  const notes = getNotes(currentUser.email);
  notesList.innerHTML = "";

  if (notes.length === 0) {
    notesList.innerHTML = "<p>Henüz not yok. Bir not ekleyin.</p>";
    return;
  }

  notes.forEach((note) => {
    const card = document.createElement("article");
    card.className = "note-card";
    card.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.content}</p>
    `;
    notesList.appendChild(card);
  });
}

function showAuth() {
  authSection.classList.remove("hidden");
  appSection.classList.add("hidden");
}

function showApp() {
  authSection.classList.add("hidden");
  appSection.classList.remove("hidden");
  welcomeText.textContent = `${currentUser.email} olarak giriş yaptınız.`;
  renderNotes();
}

function setMode(newMode) {
  mode = newMode;
  authTitle.textContent = mode === "login" ? "Giriş Yap" : "Kayıt Ol";
  toggleAuthButton.textContent = mode === "login" ? "Hesabın yok mu? Kayıt ol" : "Hesabın var mı? Giriş yap";
  authError.textContent = "";
}

function handleAuth(event) {
  event.preventDefault();
  authError.textContent = "";

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  if (!email || !password) {
    authError.textContent = "Lütfen tüm alanları doldurun.";
    return;
  }

  const users = getUsers();
  const existingUser = users.find((user) => user.email === email);

  if (mode === "register") {
    if (existingUser) {
      authError.textContent = "Bu email zaten kullanılıyor.";
      return;
    }

    users.push({ email, password });
    saveUsers(users);
    currentUser = { email };
    showApp();
    return;
  }

  if (!existingUser || existingUser.password !== password) {
    authError.textContent = "Email veya şifre yanlış.";
    return;
  }

  currentUser = { email };
  showApp();
}

function handleNoteSubmit(event) {
  event.preventDefault();
  if (!currentUser) return;

  const title = document.getElementById("note-title").value.trim();
  const content = document.getElementById("note-content").value.trim();
  if (!title || !content) return;

  const notes = getNotes(currentUser.email);
  notes.unshift({ id: Date.now().toString(), title, content });
  saveNotes(currentUser.email, notes);
  noteForm.reset();
  renderNotes();
}

authForm.addEventListener("submit", handleAuth);
toggleAuthButton.addEventListener("click", () => {
  setMode(mode === "login" ? "register" : "login");
});
logoutButton.addEventListener("click", () => {
  currentUser = null;
  showAuth();
});
noteForm.addEventListener("submit", handleNoteSubmit);

setMode("login");
showAuth();
