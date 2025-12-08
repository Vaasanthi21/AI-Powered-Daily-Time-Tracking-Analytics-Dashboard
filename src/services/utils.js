// src/services/utils.js
export function getTodayKey() {
  const today = new Date();
  return today.toISOString().split("T")[0]; // e.g. "2025-12-08"
}
