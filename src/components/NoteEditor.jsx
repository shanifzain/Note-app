import { useState } from 'react'

function NoteEditor({ note, onSave, onClose }) {
  const [title, setTitle] = useState(note.title || '')
  const [content, setContent] = useState(note.content || '')

  function handleSubmit(event) {
    event.preventDefault()
    onSave({ title, content })
  }

  return (
    <div className="editor-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <form className="editor-panel" onSubmit={handleSubmit} aria-labelledby="editor-heading">
        <div className="editor-heading">
          <h2 id="editor-heading">{note.id ? 'Edit note' : 'New note'}</h2>
          <button className="text-button" type="button" onClick={onClose}>Cancel</button>
        </div>
        <label className="editor-label">
          Title
          <input
            autoFocus
            maxLength={100}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Untitled note"
          />
        </label>
        <label className="editor-label">
          Note
          <textarea
            required
            maxLength={5000}
            rows={10}
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="Write something..."
          />
        </label>
        <div className="editor-footer">
          <span>{content.length}/5000</span>
          <button className="button button-primary" type="submit">Save note</button>
        </div>
      </form>
    </div>
  )
}

export default NoteEditor
