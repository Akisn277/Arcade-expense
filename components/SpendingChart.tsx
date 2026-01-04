"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function SpendingChart({
  expenses,
}: {
  expenses: { amount: number; purpose: string }[];
}) {
  const totals: Record<string, number> = {};

  expenses.forEach((e) => {
    const key = e.purpose || "Other";
    totals[key] = (totals[key] || 0) + Number(e.amount || 0);
  });

  const data = {
    labels: Object.keys(totals),
    datasets: [
      {
        label: "₹ Spent",
        data: Object.values(totals),
        backgroundColor: "#facc15", // arcade yellow
        borderColor: "#ef4444",     // arcade red
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "#facc15",
        },
      },
    },
    scales: {
      x: {
        ticks: { color: "#facc15" },
        grid: { color: "rgba(255,255,255,0.1)" },
      },
      y: {
        beginAtZero: true,
        ticks: { color: "#facc15" },
        grid: { color: "rgba(255,255,255,0.1)" },
      },
    },
  };

  return <Bar data={data} options={options} />;
}
