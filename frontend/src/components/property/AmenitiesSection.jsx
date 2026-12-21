import {
  FaBolt,
  FaBookReader,
  FaCheck,
  FaHamburger,
  FaParking,
  FaShieldAlt,
  FaSnowflake,
  FaTshirt,
  FaTv,
  FaVideo,
  FaWifi,
} from "react-icons/fa";

const AMENITY_CATALOG = {
  wifi: { label: "High-Speed WiFi", icon: <FaWifi /> },
  ac: { label: "Air Conditioning (AC)", icon: <FaSnowflake /> },
  meals: { label: "Meals / Mess Included", icon: <FaHamburger /> },
  laundry: { label: "Laundry Service", icon: <FaTshirt /> },
  cctv: { label: "24/7 CCTV & Security", icon: <FaVideo /> },
  security: { label: "24/7 Security Staff", icon: <FaShieldAlt /> },
  parking: { label: "Two-Wheeler Parking", icon: <FaParking /> },
  power_backup: { label: "Power Backup", icon: <FaBolt /> },
  study_room: { label: "Dedicated Study Area", icon: <FaBookReader /> },
  tv: { label: "Common TV Lounge", icon: <FaTv /> },
};

function AmenitiesSection({ amenities = [] }) {
  const normalized = Array.isArray(amenities) && amenities.length > 0
    ? amenities.map((key) => {
        const clean = String(key).toLowerCase().trim();
        return AMENITY_CATALOG[clean] || { label: key, icon: <FaCheck /> };
      })
    : [
        AMENITY_CATALOG.wifi,
        AMENITY_CATALOG.parking,
        AMENITY_CATALOG.security,
        AMENITY_CATALOG.meals,
        AMENITY_CATALOG.power_backup,
      ];

  return (
    <div className="space-y-4 pt-6 border-t border-gray-150">
      <h2 className="text-xl font-bold text-gray-900 dark:text-foreground">Offered Amenities</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {normalized.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 text-sm text-gray-700 dark:text-slate-200 bg-gray-50/70 dark:bg-slate-900/40 border border-gray-150 dark:border-border p-3.5 rounded-xl"
          >
            <span className="text-indigo-600 dark:text-indigo-400 text-lg">{item.icon}</span>
            <span className="font-semibold">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AmenitiesSection;
