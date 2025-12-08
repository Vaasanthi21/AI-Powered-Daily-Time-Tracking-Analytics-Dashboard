import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Tracker from "./pages/Tracker";
import Dashboard from "./pages/Dashboard";
import AuthGate from "./components/AuthGate";

export default function App() {
  return (
    <BrowserRouter basename="/AI-Powered-Daily-Time-Tracking-Analytics-Dashboard">
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/tracker" element={<AuthGate><Tracker /></AuthGate>} />
        <Route path="/dashboard" element={<AuthGate><Dashboard /></AuthGate>} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}
