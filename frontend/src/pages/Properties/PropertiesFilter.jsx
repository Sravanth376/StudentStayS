import { FaSearch, FaMapMarkerAlt, FaBuilding, FaUser, FaWallet } from "react-icons/fa";
import { SearchInputField } from "./PropertiesSharedComponents";

function PropertiesFilter({ filters, setFilters, onSearch }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      onSearch();
    }
  };

  return (
    <section className="mx-auto -mt-10 max-w-5xl px-6 relative z-20 transition-colors duration-300">
      <div className="rounded-[32px] bg-card p-5.5 shadow-airbnb border border-border">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 items-end">
          
          {/* City Input */}
          <SearchInputField 
            label="Location" 
            icon={<FaMapMarkerAlt className="h-4 w-4" />}
          >
            <input
              name="city"
              type="text"
              placeholder="e.g. Bhimavaram"
              value={filters.city}
              onChange={handleChange}
              onKeyDown={handleKeyPress}
              className="w-full bg-transparent p-4 pl-11 text-xs font-bold text-foreground placeholder-slate-400 dark:placeholder-slate-550 focus:outline-none"
            />
          </SearchInputField>

          {/* Property Type Dropdown */}
          <SearchInputField 
            label="Stay Type" 
            icon={<FaBuilding className="h-4 w-4" />}
          >
            <select
              name="property_type"
              value={filters.property_type}
              onChange={handleChange}
              className="w-full bg-transparent p-4 pl-11 text-xs font-bold text-foreground focus:outline-none select-none cursor-pointer"
            >
              <option value="">All Types</option>
              <option value="PG">PG</option>
              <option value="Hostel">Hostel</option>
              <option value="Apartment">Apartment</option>
            </select>
          </SearchInputField>

          {/* Gender selection */}
          <SearchInputField 
            label="Gender Rule" 
            icon={<FaUser className="h-4 w-4" />}
          >
            <select
              name="gender"
              value={filters.gender}
              onChange={handleChange}
              className="w-full bg-transparent p-4 pl-11 text-xs font-bold text-foreground focus:outline-none select-none cursor-pointer"
            >
              <option value="">All Genders</option>
              <option value="Boys">Boys</option>
              <option value="Girls">Girls</option>
              <option value="Unisex">Unisex</option>
            </select>
          </SearchInputField>

          {/* Budget filter */}
          <SearchInputField 
            label="Max Budget" 
            icon={<FaWallet className="h-4 w-4" />}
          >
            <input
              name="max_rent"
              placeholder="e.g. 10,000"
              type="number"
              value={filters.max_rent}
              onChange={handleChange}
              onKeyDown={handleKeyPress}
              className="w-full bg-transparent p-4 pl-11 text-xs font-bold text-foreground placeholder-slate-400 dark:placeholder-slate-550 focus:outline-none"
            />
          </SearchInputField>

          {/* Search CTA Trigger */}
          <button
            onClick={onSearch}
            className="flex items-center justify-center gap-2 w-full h-[46px] rounded-xl bg-indigo-650 hover:bg-indigo-755 text-white text-xs font-black tracking-wider uppercase transition hover:scale-[1.01] cursor-pointer shadow-stripe select-none mb-[1px]"
          >
            <FaSearch className="h-3.5 w-3.5" />
            <span>Search</span>
          </button>

        </div>
      </div>
    </section>
  );
}

export default PropertiesFilter;