// src/services/auth.js
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { app } from "./firebase";

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export async function handleGoogleLogin() {
  try {
    const result = await signInWithPopup(auth, provider);
    return result.user;
  } catch (error) {
    console.error("Google login failed:", error);
    throw error;
  }
}

export function watchUser(setUser) {
  return auth.onAuthStateChanged(setUser);
}

export function logout() {
  return auth.signOut();
}
