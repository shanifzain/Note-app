function formatDate(value) {
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(value))
}

function NoteCard({ note, onEdit, onDelete }) {
  return (
    <article className="note-card">
      <button className="note-content" onClick={onEdit} aria-label={`Edit ${note.title || 'untitled note'}`}>
        <h2>{note.title || 'Untitled note'}</h2>
        <p>{note.content}</p>
      </button>
      <footer className="note-footer">
        <time dateTime={note.updatedAt}>{formatDate(note.updatedAt)}</time>
        <div className="note-actions">
          <button className="text-button" onClick={onEdit}>Edit</button>
          <button className="text-button text-button-danger" onClick={onDelete}>Delete</button>
        </div>
      </footer>
    </article>
  )
}

export default NoteCard
