'use client';

import { Bar, Line, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

type ChartDataItem = {
  label: string;
  value: number;
};

type ChartProps = {
  data: ChartDataItem[];
  title: string;
};

export function BarChart({ data, title }: ChartProps) {
  const labels = data.map((d) => d.label);
  const values = data.map((d) => d.value);

  const chartData = {
    labels,
    datasets: [
      {
        label: title,
        data: values,
        backgroundColor: '#3b82f6',
      },
    ],
  };

  return <Bar data={chartData} />;
}

export function LineChart({ data, title }: ChartProps) {
  const labels = data.map((d) => d.label);
  const values = data.map((d) => d.value);

  const chartData = {
    labels,
    datasets: [
      {
        label: title,
        data: values,
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  return <Line data={chartData} />;
}

type PieProps = {
  data:{},
  title:string
}
export function PieChart({ data, title }: PieProps) {
  // const labels = data.map((d) => d.label);
  // const values = data.map((d) => d.value);
  const labels = ["upload","email"];
  const values = [data.upload_count,data.email_count];

  const chartData = {
    labels,
    datasets: [
      {
        label: title,
        data: values,
        backgroundColor: [
          '#3b82f6',
          '#ef4444',
          '#f59e0b',
          '#10b981',
          '#8b5cf6',
          '#f43f5e',
        ],
      },
    ],
  };

  return <Pie data={chartData} />;
}
