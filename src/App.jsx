import { useState, useEffect } from "react";

export default function App() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  // Load notes safely
  useEffect(() => {
    try {
      const savedNotes = JSON.parse(localStorage.getItem("notes"));
      if (savedNotes) setNotes(savedNotes);
    } catch (error) {
      console.error("Failed to load notes");
    }
  }, []);

  // Save notes
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const handleAddNote = () => {
    if (!note.trim()) return;

    if (editId !== null) {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === editId
            ? { ...n, text: note, time: new Date().toLocaleString() }
            : n,
        ),
      );
      setEditId(null);
    } else {
      const newNote = {
        id: Date.now(),
        text: note,
        time: new Date().toLocaleString(),
        pinned: false,
      };
      setNotes((prev) => [newNote, ...prev]);
    }

    setNote("");
  };

  const handleDelete = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const handleEdit = (id) => {
    const n = notes.find((n) => n.id === id);
    setNote(n.text);
    setEditId(id);
  };

  const togglePin = (id) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)),
    );
  };

  // Filter + sort
  const filteredNotes = notes
    .filter((n) => n.text.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => b.pinned - a.pinned);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col items-center p-4 sm:p-6">
      <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-gray-800 dark:text-white">
        Notes App
      </h1>

      {/* Input */}
      <div className="flex flex-col sm:flex-row gap-2 w-full max-w-md">
        <input
          className="flex-1 p-2 border rounded dark:bg-gray-800 dark:text-white"
          placeholder="Write a note..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddNote()}
        />
        <button
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          onClick={handleAddNote}
        >
          {editId !== null ? "Update" : "Add"}
        </button>
      </div>

      {/* Search */}
      <input
        className="mt-4 w-full max-w-md p-2 border rounded dark:bg-gray-800 dark:text-white"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Notes List */}
      <div className="mt-6 w-full max-w-md space-y-3 max-h-[60vh] overflow-y-auto">
        {filteredNotes.length === 0 ? (
          <p className="text-gray-500 text-center">No notes found...</p>
        ) : (
          filteredNotes.map((n) => (
            <div
              key={n.id}
              className={`p-4 rounded shadow flex justify-between items-center transition ${
                n.pinned ? "bg-yellow-100" : "bg-white dark:bg-gray-800"
              }`}
            >
              <div>
                <p className="font-medium dark:text-white">{n.text}</p>
                <p className="text-sm text-gray-500">{n.time}</p>
              </div>

              <div className="flex gap-2">
                <button
                  className="bg-green-500 text-white px-2 py-1 rounded"
                  onClick={() => togglePin(n.id)}
                >
                  {n.pinned ? "Unpin" : "Pin"}
                </button>
                <button
                  className="bg-yellow-400 px-2 py-1 rounded"
                  onClick={() => handleEdit(n.id)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded"
                  onClick={() => handleDelete(n.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
