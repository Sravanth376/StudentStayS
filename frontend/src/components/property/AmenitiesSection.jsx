import { FaWifi, FaParking, FaShieldAlt, FaHamburger, FaTv, FaBolt } from "react-icons/fa";

function AmenitiesSection() {
  const list = [
    { label: "High-Speed WiFi", icon: <FaWifi /> },
    { label: "Bicycle / Bike Parking", icon: <FaParking /> },
    { label: "24/7 Security Staff", icon: <FaShieldAlt /> },
    { label: "Canteen / Mess Included", icon: <FaHamburger /> },
    { label: "Common TV", icon: <FaTv /> },
    { label: "Power Backup", icon: <FaBolt /> },
  ];

  return (
    <div className="space-y-4 pt-6 border-t border-gray-150">
      <h2 className="text-xl font-bold text-gray-900">Offered Amenities</h2>
      <div className="grid grid-cols-2 gap-4">
        {list.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3 text-sm text-gray-655 bg-gray-50/50 border border-gray-150 p-3.5 rounded-xl">
            <span className="text-indigo-650 text-lg">{item.icon}</span>
            <span className="font-semibold text-gray-800">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AmenitiesSection;
