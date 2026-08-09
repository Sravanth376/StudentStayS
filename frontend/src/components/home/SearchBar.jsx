import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

function SearchBar() {
  const [city, setCity] = useState("");
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (city.trim()) params.append("city", city.trim());
    if (type) params.append("property_type", type);
    
    if (budget === "Below ₹5,000") {
      params.append("max_rent", "5000");
    } else if (budget === "₹5,000 - ₹8,000") {
      params.append("min_rent", "5000");
      params.append("max_rent", "8000");
    } else if (budget === "Above ₹8,000") {
      params.append("min_rent", "8000");
    }

    navigate(`/properties?${params.toString()}`);
  };

  return (
    <section className="-mt-12 relative z-20 px-6">
      <div className="mx-auto max-w-5xl rounded-3xl bg-card p-5 shadow-airbnb border border-border transition-colors duration-300">
        <div className="grid gap-4 md:grid-cols-4">
          
          <input
            type="text"
            placeholder="Search City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="rounded-xl border border-border bg-card text-foreground p-4 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 placeholder-slate-400 dark:placeholder-slate-550"
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-xl border border-border bg-card text-foreground p-4 text-xs focus:outline-none select-none cursor-pointer"
          >
            <option value="">Property Type</option>
            <option value="PG">PG</option>
            <option value="Hostel">Hostel</option>
            <option value="Apartment">Apartment</option>
          </select>

          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="rounded-xl border border-border bg-card text-foreground p-4 text-xs focus:outline-none select-none cursor-pointer"
          >
            <option value="">Budget</option>
            <option value="Below ₹5,000">Below ₹5,000</option>
            <option value="₹5,000 - ₹8,000">₹5,000 - ₹8,000</option>
            <option value="Above ₹8,000">Above ₹8,000</option>
          </select>

          <button
            onClick={handleSearch}
            className="flex items-center justify-center gap-2 rounded-xl bg-indigo-650 hover:bg-indigo-755 text-white p-4 font-bold text-xs uppercase transition hover:scale-[1.01] cursor-pointer shadow-stripe"
          >
            <FaSearch />
            Search
          </button>

        </div>
      </div>
    </section>
  );
}

export default SearchBar;