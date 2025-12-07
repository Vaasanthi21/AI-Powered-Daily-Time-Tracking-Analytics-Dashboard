// src/components/AuthGate.jsx
import { useEffect, useState } from 'react';
import { watchUser } from '../services/auth';
import { Navigate } from 'react-router-dom';

export default function AuthGate({ children }) {
  const [user, setUser] = useState(undefined); // undefined: loading; null: logged out
  useEffect(() => watchUser(setUser), []);
  if (user === undefined) return <div className="p-8">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
