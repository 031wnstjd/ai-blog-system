"use client";

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

interface MonthlyPostsChartProps {
  labels: string[];
  data: number[];
}

export default function MonthlyPostsChart({
  labels,
  data,
}: MonthlyPostsChartProps) {
  return (
    <Bar
      data={{
        labels,
        datasets: [
          {
            label: "Posts",
            data,
            backgroundColor: "#3b82f6",
            borderRadius: 6,
          },
        ],
      }}
      options={{
        responsive: true,
        scales: {
          y: {
            beginAtZero: true,
            ticks: { stepSize: 1, color: "#a1a1aa" },
            grid: { color: "#27272a" },
          },
          x: {
            ticks: { color: "#a1a1aa" },
            grid: { display: false },
          },
        },
        plugins: {
          legend: { display: false },
        },
      }}
    />
  );
}
