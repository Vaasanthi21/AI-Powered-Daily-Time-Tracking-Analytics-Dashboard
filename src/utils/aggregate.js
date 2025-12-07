// src/utils/aggregate.js
export const groupByCategory = (list) =>
  list.reduce((acc, a) => {
    const key = a.category || 'Other';
    acc[key] = (acc[key] || 0) + (a.minutes || 0);
    return acc;
  }, {});
