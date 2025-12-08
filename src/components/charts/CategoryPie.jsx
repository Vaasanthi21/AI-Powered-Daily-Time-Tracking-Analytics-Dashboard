// src/components/charts/CategoryPie.jsx
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
ChartJS.register(ArcElement, Tooltip, Legend);

export default function CategoryPie({ dataMap }) {
  const labels = Object.keys(dataMap);
  const values = Object.values(dataMap);
  return <Pie data={{
    labels,
    datasets: [{ data: values, backgroundColor: ['#4F46E5','#22C55E','#F59E0B','#EF4444','#06B6D4','#A855F7','#94A3B8'] }]
  }} />;
}
