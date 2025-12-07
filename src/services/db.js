// src/services/db.js
import { db } from './firebase';
import { doc, collection, addDoc, deleteDoc, updateDoc, onSnapshot, serverTimestamp, query } from 'firebase/firestore';

export const dayColl = (uid, dateKey) =>
  collection(doc(collection(db, 'users'), uid), 'days', dateKey, 'activities');

export const watchDay = (uid, dateKey, cb) =>
  onSnapshot(query(dayColl(uid, dateKey)), (snap) => {
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    cb(items);
  });

export const addActivity = async (uid, dateKey, activity) => {
  try {
    await addDoc(
      collection(db, "users", uid, "days", dateKey, "activities"),
      {
        title: 'Deep Work', category: 'Work', // optional 
        minutes: 120, // integer 
        createdAt: serverTimestamp(), 
        updatedAt: serverTimestamp()
      }
    );
  } catch (err) {
    console.error("Error adding activity:", err);
  }
};

export const deleteActivity = (uid, dateKey, id) =>
  deleteDoc(doc(dayColl(uid, dateKey), id));

export const updateActivity = (uid, dateKey, id, data) =>
  updateDoc(doc(dayColl(uid, dateKey), id), { ...data, updatedAt: serverTimestamp() });
