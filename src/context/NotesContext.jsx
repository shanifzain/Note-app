
import api from "../api/axios";
import { createContext, useState, useEffect } from "react";

export const NotesContext = createContext();

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // GET: Fetch all notes
  const fetchNotes = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get("/notes");
      setNotes(response.data);
    } catch (err) {
      setError("Failed to fetch notes");
    } finally {
      setLoading(false);
    }
  };

  // POST: Create a note
  const createNote = async (note) => {
    const now = new Date().toISOString();

    const response = await api.post("/notes", {
      ...note,
      createdAt: now,
      updatedAt: now,
    });

    setNotes((current) => [response.data, ...current]);
  };

  // PATCH: Update a note
  const updateNote = async (id, updates) => {
    const response = await api.patch(`/notes/${id}`, {
      ...updates,
      updatedAt: new Date().toISOString(),
    });

    setNotes((current) =>
      current.map((note) =>
        note.id === id ? response.data : note
      )
    );
  };

  // DELETE: Delete a note
  const deleteNote = async (id) => {
    await api.delete(`/notes/${id}`);

    setNotes((current) =>
      current.filter((note) => note.id !== id)
    );
  };

  // Fetch notes when Provider mounts
  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <NotesContext.Provider
      value={{
        notes,
        loading,
        error,
        fetchNotes,
        createNote,
        updateNote,
        deleteNote,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}
