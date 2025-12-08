// src/pages/Landing.jsx
export default function Landing() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700 text-white">
      <h1 className="text-4xl font-bold mb-4">Welcome to Time Tracker</h1>
      <p className="text-lg mb-6">Track your time efficiently and stay productive.</p>
      <a href="/login" className="bg-white text-indigo-600 px-6 py-2 rounded shadow hover:bg-gray-100 transition">
        Get Started
      </a>
    </div>
  );
}
