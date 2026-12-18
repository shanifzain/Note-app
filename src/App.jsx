import { useState, useContext,useEffect } from 'react';
import NoteCard from './components/NoteCard.jsx';
import NoteEditor from './components/NoteEditor.jsx';
import './App.css';
import { NotesContext } from './context/NotesContext';



function App() {
  const [search, setSearch] = useState('')
  const [editingNote, setEditingNote] = useState(null)
  const { notes, loading, error, createNote, updateNote, deleteNote } =
  useContext(NotesContext);
console.log(notes);
  if (loading) {
    return <h2>Loading notes...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }
  

 
  const visibleNotes = notes
    .filter((note) => `${note.title} ${note.content}`.toLowerCase().includes(search.toLowerCase()))
    .sort((first, second) => new Date(second.updatedAt) - new Date(first.updatedAt))

  async function saveNote({ title, content }) {
  const noteData = {
    title: title.trim(),
    content: content.trim(),
  };

  try {
    if (editingNote?.id) {
      await updateNote(editingNote.id, noteData);
    } else {
      await createNote(noteData);
    }

    setEditingNote(null);
  } catch (err) {
    alert("Failed to save note");
  }
}
async function handleDeleteNote(id) {
  if (!window.confirm('Delete this note?')) return;

  try {
    await deleteNote(id);
  } catch (err) {
    alert("Failed to delete note");
  }
}

  return (
    <main id="home" className="app-shell">
      <header className="app-header">
        <a className="wordmark" href="#home" aria-label="Daybook home">daybook<span>.</span></a>
        <button className="button button-primary" onClick={() => setEditingNote({ title: '', content: '' })}>
          New note
        </button>
      </header>

      <section className="notes-section" aria-labelledby="notes-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A quiet place for your thoughts</p>
            <h1 id="notes-heading">Your notes <span>{visibleNotes.length}</span></h1>
          </div>
          <label className="search-field">
            <span className="visually-hidden">Search notes</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search notes"
            />
          </label>
        </div>

        {visibleNotes.length > 0 ? (
          <div className="notes-list">
            {visibleNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={() => setEditingNote(note)}
                onDelete={() => handleDeleteNote(note.id)}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>{search ? 'No matching notes' : 'Nothing here yet'}</h2>
            <p>{search ? 'Try another search.' : 'Create a note to get started.'}</p>
            {!search && (
              <button className="button button-secondary" onClick={() => setEditingNote({ title: '', content: '' })}>
                Write your first note
              </button>
            )}
          </div>
        )}
      </section>

      {editingNote && (
        <NoteEditor
          key={editingNote.id || 'new-note'}
          note={editingNote}
          onSave={saveNote}
          onClose={() => setEditingNote(null)}
        />
      )}
    </main>
  )
}

export default App
