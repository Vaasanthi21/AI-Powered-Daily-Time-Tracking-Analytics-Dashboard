// src/pages/Tracker.jsx
import { useState, useEffect } from "react";
import { db } from "../services/firebase";
import { collection, addDoc, onSnapshot, deleteDoc, doc } from "firebase/firestore";

export default function Tracker() {
  const [text, setText] = useState("");
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "entries"), (snap) => {
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setEntries(data);
    });
    return () => unsub();
  }, []);

  const addEntry = async () => {
    if (text.trim()) {
      await addDoc(collection(db, "entries"), { text, timestamp: Date.now() });
      setText("");
    }
  };

  const removeEntry = async (id) => {
    await deleteDoc(doc(db, "entries", id));
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Track Your Time</h2>
      <div className="flex gap-2 mb-4">
        <input value={text} onChange={(e) => setText(e.target.value)} className="border px-4 py-2 rounded w-full" />
        <button onClick={addEntry} className="bg-green-600 text-white px-4 py-2 rounded">Add</button>
      </div>
      <ul>
        {entries.map((entry) => (
          <li key={entry.id} className="flex justify-between items-center mb-2">
            <span>{entry.text}</span>
            <button onClick={() => removeEntry(entry.id)} className="text-red-500 hover:underline">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
