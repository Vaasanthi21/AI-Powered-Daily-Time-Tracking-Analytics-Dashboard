// src/utils/validate.js
export const clampMinutes = (value) => Math.max(0, Math.floor(Number(value) || 0));
export const sumMinutes = (list) => list.reduce((acc, a) => acc + (a.minutes || 0), 0);
export const canAdd = (currentTotal, add) => currentTotal + add <= 1440;
