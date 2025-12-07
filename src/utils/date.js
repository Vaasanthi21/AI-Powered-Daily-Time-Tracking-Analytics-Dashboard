// src/utils/date.js
export const toKey = (date) =>
  new Date(date).toISOString().slice(0, 10); // YYYY-MM-DD
