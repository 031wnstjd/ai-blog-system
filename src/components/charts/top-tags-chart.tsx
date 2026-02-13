"use client";

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from "chart.js";
import { CHART_COLORS } from "@/lib/constants/colors";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

interface TopTagsChartProps {
  labels: string[];
  data: number[];
}

export default function TopTagsChart({ labels, data }: TopTagsChartProps) {
  return (
    <Bar
      data={{
        labels,
        datasets: [
          {
            label: "Usage",
            data,
            backgroundColor: CHART_COLORS.slice(0, labels.length).map(
              (c) => c + "99"
            ),
            borderColor: CHART_COLORS.slice(0, labels.length),
            borderWidth: 1,
            borderRadius: 4,
          },
        ],
      }}
      options={{
        indexAxis: "y",
        responsive: true,
        scales: {
          x: {
            beginAtZero: true,
            ticks: { stepSize: 1, color: "#a1a1aa" },
            grid: { color: "#27272a" },
          },
          y: {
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
