// src/components/charts/DurationBar.jsx
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function DurationBar({ activities }) {
  const labels = activities.map(a => a.title);
  const values = activities.map(a => a.minutes);
  return <Bar data={{
    labels,
    datasets: [{ label: 'Minutes', data: values, backgroundColor: '#4F46E5' }]
  }} options={{ responsive: true, plugins: { legend: { display: false }}}} />;
}
