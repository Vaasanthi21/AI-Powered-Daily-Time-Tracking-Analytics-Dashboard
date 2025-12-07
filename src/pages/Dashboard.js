// src/pages/Dashboard.jsx
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { watchUser } from '../services/auth';
import { watchDay } from '../services/db';
import { groupByCategory } from '../utils/aggregate';
import { sumMinutes } from '../utils/validate';
import CategoryPie from '../components/charts/CategoryPie';
import DurationBar from '../components/charts/DurationBar';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [activities, setActivities] = useState([]);
  const [params] = useSearchParams();
  const dateKey = params.get('date');

  useEffect(() => watchUser(setUser), []);
  useEffect(() => {
    if (!user || !dateKey) return;
    const stop = watchDay(user.uid, dateKey, setActivities);
    return () => stop && stop();
  }, [user, dateKey]);

  const total = sumMinutes(activities);
  const byCat = groupByCategory(activities);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">Dashboard • {dateKey}</h1>
      </header>

      {activities.length === 0 ? (
        <div className="text-center p-10 border rounded">
          <div className="text-5xl mb-2">📭</div>
          <p className="text-lg mb-1">No data available</p>
          <p className="text-sm text-gray-600">Start logging your day now</p>
        </div>
      ) : (
        <>
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded">
              <p className="text-sm text-gray-600">Total hours</p>
              <p className="text-2xl font-semibold">{(total / 60).toFixed(2)} h</p>
            </div>
            <div className="p-4 border rounded">
              <p className="text-sm text-gray-600">Activities</p>
              <p className="text-2xl font-semibold">{activities.length}</p>
            </div>
            <div className="p-4 border rounded">
              <p className="text-sm text-gray-600">Categories</p>
              <p className="text-2xl font-semibold">{Object.keys(byCat).length}</p>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 border rounded">
              <h2 className="text-lg font-medium mb-2">Time per category</h2>
              <CategoryPie dataMap={byCat} />
            </div>
            <div className="p-4 border rounded">
              <h2 className="text-lg font-medium mb-2">Activity durations</h2>
              <DurationBar activities={activities} />
            </div>
          </section>
        </>
      )}
    </div>
  );
}
