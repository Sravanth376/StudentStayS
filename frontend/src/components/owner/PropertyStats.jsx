import { FaBuilding, FaCheckCircle, FaTimesCircle, FaCoins } from "react-icons/fa";

function PropertyStats({ stats }) {
  const cards = [
    {
      label: "Total Properties",
      value: stats?.total_properties ?? 0,
      icon: <FaBuilding className="text-indigo-600 h-6 w-6" />,
      bg: "bg-indigo-50",
    },
    {
      label: "Available Listings",
      value: stats?.available_properties ?? 0,
      icon: <FaCheckCircle className="text-emerald-600 h-6 w-6" />,
      bg: "bg-emerald-50",
    },
    {
      label: "Occupied Listings",
      value: stats?.occupied_properties ?? 0,
      icon: <FaTimesCircle className="text-rose-600 h-6 w-6" />,
      bg: "bg-rose-50",
    },
    {
      label: "Average Rent",
      value: `₹${(stats?.average_rent ?? 0).toLocaleString()}`,
      icon: <FaCoins className="text-amber-600 h-6 w-6" />,
      bg: "bg-amber-50",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-between"
        >
          <div className="space-y-1">
            <span className="text-sm font-semibold text-gray-500">{card.label}</span>
            <p className="text-3xl font-extrabold text-gray-900 tracking-tight">{card.value}</p>
          </div>
          <div className={`p-4 rounded-xl ${card.bg}`}>{card.icon}</div>
        </div>
      ))}
    </div>
  );
}

export default PropertyStats;
