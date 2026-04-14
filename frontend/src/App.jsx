import { useState } from "react";
import LoginRegister from "./components/LoginRegister.jsx";
import NotesList from "./components/NotesList.jsx";
import styles from "./styles/App.module.css";

const initialNotes = [
  { id: "1", title: "Örnek Not", content: "Bu not, notlar listesinin nasıl görüneceğini gösterir." },
  { id: "2", title: "Görev", content: "Backend auth rotası ve frontend bileşeni hazır." },
];

function App() {
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState(initialNotes);

  return (
    <div className={styles.appWrapper}>
      <header className={styles.header}>
        <h1>Not Defteri MVP</h1>
        {user && <p>Hoş geldiniz, {user.email}</p>}
      </header>

      {!user ? (
        <LoginRegister onAuthSuccess={setUser} />
      ) : (
        <main>
          <NotesList notes={notes} />
        </main>
      )}
    </div>
  );
}

export default App;
