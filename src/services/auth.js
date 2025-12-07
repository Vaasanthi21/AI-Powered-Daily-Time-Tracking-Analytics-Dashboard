// src/services/auth.js
import { auth, googleProvider } from './firebase';
import { signInWithPopup, signOut, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';

export const watchUser = (cb) => onAuthStateChanged(auth, cb);
export const loginGoogle = () => signInWithPopup(auth, googleProvider);
export const loginEmail = (email, pwd) => signInWithEmailAndPassword(auth, email, pwd);
export const signupEmail = (email, pwd) => createUserWithEmailAndPassword(auth, email, pwd);
export const logout = () => signOut(auth);
