"use client";

import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { CHART_COLORS } from "@/lib/constants/colors";

ChartJS.register(ArcElement, Tooltip, Legend);

interface TagDistributionChartProps {
  labels: string[];
  data: number[];
}

export default function TagDistributionChart({
  labels,
  data,
}: TagDistributionChartProps) {
  return (
    <Doughnut
      data={{
        labels,
        datasets: [
          {
            data,
            backgroundColor: CHART_COLORS.slice(0, labels.length),
            borderWidth: 0,
          },
        ],
      }}
      options={{
        responsive: true,
        plugins: {
          legend: { position: "bottom", labels: { color: "#a1a1aa" } },
        },
      }}
    />
  );
}
