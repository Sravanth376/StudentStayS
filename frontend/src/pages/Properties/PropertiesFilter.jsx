import { useEffect, useState } from "react";
import {
  FaBuilding,
  FaCheckCircle,
  FaCrosshairs,
  FaMapMarkerAlt,
  FaSearch,
  FaUser,
  FaWallet,
} from "react-icons/fa";
import { getCampuses } from "@/services/propertyService";
import { SearchInputField } from "./PropertiesSharedComponents";

const AMENITY_CHIPS = [
  { key: "wifi", label: "WiFi" },
  { key: "ac", label: "AC" },
  { key: "meals", label: "Meals" },
  { key: "laundry", label: "Laundry" },
  { key: "cctv", label: "CCTV" },
  { key: "power_backup", label: "Power Backup" },
  { key: "parking", label: "Parking" },
];

function PropertiesFilter({ filters, setFilters, onSearch }) {
  const [campuses, setCampuses] = useState([]);

  useEffect(() => {
    getCampuses()
      .then((res) => setCampuses(res.campuses || []))
      .catch(() => {});
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      onSearch();
    }
  };

  const toggleAmenity = (key) => {
    setFilters((prev) => {
      const current = Array.isArray(prev.amenities) ? prev.amenities : [];
      const exists = current.includes(key);
      return {
        ...prev,
        amenities: exists ? current.filter((a) => a !== key) : [...current, key],
      };
    });
  };

  const handleCampusChange = (e) => {
    const campus = campuses.find((c) => c.id === e.target.value);
    if (campus) {
      setFilters((prev) => ({ ...prev, lat: String(campus.lat), lng: String(campus.lng) }));
    } else {
      setFilters((prev) => ({ ...prev, lat: "", lng: "" }));
    }
  };

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      setFilters((prev) => ({
        ...prev,
        lat: pos.coords.latitude.toFixed(6),
        lng: pos.coords.longitude.toFixed(6),
      }));
    });
  };

  return (
    <section className="mx-auto -mt-10 max-w-6xl px-6 relative z-20 transition-colors duration-300">
      <div className="rounded-[32px] bg-card p-5.5 shadow-airbnb border border-border space-y-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 items-end">
          <SearchInputField label="Location" icon={<FaMapMarkerAlt className="h-4 w-4" />}>
            <input
              name="city"
              type="text"
              placeholder="e.g. Bhimavaram"
              value={filters.city}
              onChange={handleChange}
              onKeyDown={handleKeyPress}
              className="w-full bg-transparent p-4 pl-11 text-xs font-bold text-foreground placeholder-slate-400 focus:outline-none"
            />
          </SearchInputField>

          <SearchInputField label="Stay Type" icon={<FaBuilding className="h-4 w-4" />}>
            <select
              name="property_type"
              value={filters.property_type}
              onChange={handleChange}
              className="w-full bg-transparent p-4 pl-11 text-xs font-bold text-foreground focus:outline-none cursor-pointer"
            >
              <option value="">All Types</option>
              <option value="PG">PG</option>
              <option value="Hostel">Hostel</option>
              <option value="Apartment">Apartment</option>
            </select>
          </SearchInputField>

          <SearchInputField label="Gender Rule" icon={<FaUser className="h-4 w-4" />}>
            <select
              name="gender"
              value={filters.gender}
              onChange={handleChange}
              className="w-full bg-transparent p-4 pl-11 text-xs font-bold text-foreground focus:outline-none cursor-pointer"
            >
              <option value="">All Genders</option>
              <option value="Boys">Boys</option>
              <option value="Girls">Girls</option>
              <option value="Unisex">Unisex</option>
            </select>
          </SearchInputField>

          <SearchInputField label="Max Budget" icon={<FaWallet className="h-4 w-4" />}>
            <input
              name="max_rent"
              placeholder="e.g. 10,000"
              type="number"
              value={filters.max_rent}
              onChange={handleChange}
              onKeyDown={handleKeyPress}
              className="w-full bg-transparent p-4 pl-11 text-xs font-bold text-foreground placeholder-slate-400 focus:outline-none"
            />
          </SearchInputField>

          <button
            onClick={onSearch}
            className="flex items-center justify-center gap-2 w-full h-[46px] rounded-xl bg-indigo-650 hover:bg-indigo-755 text-white text-xs font-black tracking-wider uppercase transition hover:scale-[1.01] cursor-pointer shadow-stripe select-none mb-[1px]"
          >
            <FaSearch className="h-3.5 w-3.5" />
            <span>Search</span>
          </button>
        </div>

        {/* Advanced Airbnb-style Distance, Verification, Sort & Amenity Pills */}
        <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {campuses.length > 0 && (
              <select
                onChange={handleCampusChange}
                className="rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-bold text-foreground cursor-pointer"
                defaultValue="srkr"
              >
                {campuses.map((c) => (
                  <option key={c.id} value={c.id}>
                    Near: {c.name.split(",")[0]}
                  </option>
                ))}
              </select>
            )}

            <button
              type="button"
              onClick={handleUseMyLocation}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-bold text-foreground hover:border-indigo-400 cursor-pointer"
              title="Calculate distance from your current GPS location"
            >
              <FaCrosshairs className="h-3 w-3 text-indigo-600" />
              <span>Use My GPS</span>
            </button>

            <select
              name="max_distance_km"
              value={filters.max_distance_km || ""}
              onChange={handleChange}
              className="rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-bold text-foreground cursor-pointer"
            >
              <option value="">Any Distance</option>
              <option value="1">Within 1 km</option>
              <option value="3">Within 3 km</option>
              <option value="5">Within 5 km</option>
              <option value="10">Within 10 km</option>
            </select>

            <select
              name="ordering"
              value={filters.ordering || ""}
              onChange={handleChange}
              className="rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-bold text-foreground cursor-pointer"
            >
              <option value="">Sort: Default</option>
              <option value="distance">Nearest First</option>
              <option value="rating">Top Rated</option>
              <option value="rent">Price: Low to High</option>
              <option value="-rent">Price: High to Low</option>
            </select>

            <button
              type="button"
              onClick={() =>
                setFilters((prev) => ({
                  ...prev,
                  verified: prev.verified === "true" ? "" : "true",
                }))
              }
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                filters.verified === "true"
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                  : "border-border bg-background text-foreground"
              }`}
            >
              <FaCheckCircle className="h-3 w-3" />
              <span>Verified Only</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {AMENITY_CHIPS.map((chip) => {
              const active = (filters.amenities || []).includes(chip.key);
              return (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => toggleAmenity(chip.key)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold border transition cursor-pointer ${
                    active
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-background text-slate-600 dark:text-slate-300 border-border hover:border-indigo-400"
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PropertiesFilter;
