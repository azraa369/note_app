import styles from "../styles/App.module.css";

function NotesList({ notes }) {
  return (
    <section className={styles.notesSection}>
      <h2>Notlar</h2>
      <div className={styles.notesGrid}>
        {notes.length === 0 ? (
          <p>Henüz not yok. Yeni not ekleyin.</p>
        ) : (
          notes.map((note) => (
            <article key={note.id} className={styles.noteCard}>
              <h3>{note.title}</h3>
              <p>{note.content}</p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default NotesList;
