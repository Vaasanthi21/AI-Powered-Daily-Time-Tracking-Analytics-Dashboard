// src/pages/Tracker.jsx
import { useEffect, useState } from 'react';
import { watchUser } from '../services/auth';
import { watchDay, addActivity, deleteActivity, updateActivity } from '../services/db';
import { sumMinutes, canAdd, clampMinutes } from '../utils/validate';
import { toKey } from '../utils/date';
import { CATEGORIES } from '../utils/categories';
import { useNavigate } from 'react-router-dom';

export default function Tracker() {
  const [user, setUser] = useState(null);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ title: '', category: '', minutes: 0 });
  const navigate = useNavigate();

  useEffect(() => watchUser(setUser), []);
  useEffect(() => {
    if (!user) return;
    const stop = watchDay(user.uid, toKey(date), setList);
    return () => stop && stop();
  }, [user, date]);

  const total = sumMinutes(list);
  const remaining = 1440 - total;
  const canAnalyse = total > 0 && total <= 1440;

  const onAdd = async (e) => {
    e.preventDefault();
    const minutes = clampMinutes(form.minutes);
    if (!form.title || minutes <= 0) return;
    if (!canAdd(total, minutes)) return alert('Exceeds 1440 minutes. Adjust duration.');
    await addActivity(user.uid, toKey(date), {
      title: form.title,
      category: form.category || 'Other',
      minutes,
    });
    setForm({ title: '', category: '', minutes: 0 });
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Time Tracker</h1>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="border p-2 rounded" />
      </header>

      <section className="p-4 border rounded">
        <p className="text-sm">
          Total: {Math.floor(total / 60)}h {total % 60}m • Remaining: {Math.floor(remaining / 60)}h {remaining % 60}m
        </p>
        <form onSubmit={onAdd} className="grid grid-cols-1 md:grid-cols-4 gap-3 mt-3">
          <input placeholder="Activity title"
                 value={form.title}
                 onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                 className="border p-2 rounded" />
          <select value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                  className="border p-2 rounded">
            <option value="">Category (optional)</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <input type="number" min="1" placeholder="Minutes"
                 value={form.minutes}
                 onChange={(e) => setForm((f) => ({ ...f, minutes: e.target.value }))}
                 className="border p-2 rounded" />
          <button type="submit" className="bg-blue-600 text-white rounded px-3 py-2 hover:opacity-90 transition">Add</button>
        </form>
      </section>

      <section className="p-4 border rounded">
        {list.length === 0 ? (
          <div className="text-center p-6">
            <div className="text-5xl mb-2">😴</div>
            <p className="text-lg mb-1">No data available</p>
            <p className="text-sm text-gray-600">Start logging your day now</p>
          </div>
        ) : (
          <ul className="divide-y">
            {list.map((a) => (
              <li key={a.id} className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium">{a.title}</p>
                  <p className="text-sm text-gray-600">{a.category} • {a.minutes}m</p>
                </div>
                <div className="flex gap-2">
                  <button className="border px-3 py-1 rounded"
                          onClick={async () => {
                            const n = prompt('New minutes', a.minutes);
                            const minutes = clampMinutes(n);
                            if (!canAdd(total - a.minutes, minutes)) return alert('Exceeds 1440');
                            await updateActivity(user.uid, toKey(date), a.id, { minutes });
                          }}>
                    Edit
                  </button>
                  <button className="border px-3 py-1 rounded"
                          onClick={() => deleteActivity(user.uid, toKey(date), a.id)}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="flex justify-end">
        <button
          disabled={!canAnalyse}
          onClick={() => navigate(`/dashboard?date=${toKey(date)}`)}
          className={`px-4 py-2 rounded ${canAnalyse ? 'bg-green-600 text-white hover:opacity-90' : 'bg-gray-300 text-gray-600'}`}>
          Analyse
        </button>
      </div>
    </div>
  );
}
