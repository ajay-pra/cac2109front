import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { FaTrash } from "react-icons/fa";
import { logEvent } from "./eventLogger";

const NotesSection = ({ video }) => {
  const [noteText, setNoteText] = useState("");
  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    try {
      const res = await fetch(`http://localhost:5000/notes/${video.id}`);
      const data = await res.json();
      if (data.success) setNotes(data.notes);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async () => {
    if (!noteText) return;
    try {
      const res = await fetch("http://localhost:5000/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ videoId: video.id, text: noteText }),
      });
      const data = await res.json();
      if (data.success) {
        setNoteText("");
        fetchNotes();

        logEvent("NOTE_ADDED", {
          videoId: video.id,
          noteId: data.note.id,
          text: noteText,
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deleteNote = async (noteId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This note will be deleted permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return;

    try {
      await fetch("http://localhost:5000/notes/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ videoId: video.id, noteId }),
      });
      fetchNotes();

      logEvent("NOTE_DELETED", {
        videoId: video.id,
        noteId,
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="mt-4 p-3 border rounded bg-light">
      <h5>Notes</h5>
      <textarea
        className="form-control mb-2"
        placeholder="Jot down your idea..."
        value={noteText}
        onChange={(e) => setNoteText(e.target.value)}
      />
      <button className="btn btn-primary btn-sm mb-3" onClick={addNote}>
        Add Note
      </button>

      {notes.length === 0 && <p className="text-muted">No notes yet.</p>}

      {notes.map((n) => (
        <div key={n.id} className="d-flex justify-content-between align-items-center mb-2 p-2 border rounded bg-white">
          <span>{n.text}</span>
          <button className="btn btn-sm btn-link text-danger p-0" onClick={() => deleteNote(n.id)}>
            <FaTrash />
          </button>
        </div>
      ))}
    </div>
  );
};

export default NotesSection;
