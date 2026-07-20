import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function SubscriptionChart({ subscriptions }) {
 const data = {
  labels: subscriptions.map((sub) => sub.name),
  datasets: [
    {
      label: "Subscription Cost (₹)",
      data: subscriptions.map((sub) => Number(sub.price)),
      backgroundColor: "#2563eb",
      borderColor: "#1d4ed8",
      borderWidth: 1,
    },
  ],
};

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
      },
    },
    scales: {
    y: {
      beginAtZero: true,
    },
  },

  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
      <h2 className="text-2xl font-bold mb-5">
        Monthly Subscription Cost
      </h2>

      <Bar data={data} options={options} />
    </div>
  );
}

export default SubscriptionChart;