// src/pages/Login.jsx
import { handleGoogleLogin } from "../services/auth";

export default function Login() {
  const login = async () => {
    try {
      const user = await handleGoogleLogin();
      window.location.href = "/dashboard";
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h2 className="text-2xl font-semibold mb-4">Login to Time Tracker</h2>
      <button onClick={login} className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
        Sign in with Google
      </button>
    </div>
  );
}
