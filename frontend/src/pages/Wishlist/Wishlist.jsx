import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getFavorites, removeFromFavorites } from "@/services/propertyService";
import WishlistItem from "@/components/student/WishlistItem";
import EmptyState from "@/components/owner/EmptyState";
import Toast from "@/components/common/Toast";
import { Input } from "@/components/ui/input";
import { FaHeart, FaSearch, FaFilter, FaArrowDown } from "react-icons/fa";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [genderFilter, setGenderFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("NEWEST");

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getFavorites();
      setWishlist(data.results || data);
    } catch (err) {
      console.error(err);
      setError("Failed to retrieve saved listings. Please reload.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleRemove = async (id) => {
    try {
      await removeFromFavorites(id);
      setWishlist((prev) => prev.filter((item) => item.id !== id));
      showToast("Removed property from saved wishlist.", "success");
    } catch (err) {
      console.error(err);
      showToast("Failed to remove saved property.", "error");
    }
  };

  const filteredWishlist = wishlist
    .filter((item) => {
      const query = search.trim().toLowerCase();
      const matchesSearch = 
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.city.toLowerCase().includes(query) ||
        item.address.toLowerCase().includes(query);

      const matchesType = typeFilter === "ALL" || item.property_type === typeFilter;
      const matchesGender = genderFilter === "ALL" || item.gender === genderFilter;

      return matchesSearch && matchesType && matchesGender;
    })
    .sort((a, b) => {
      if (sortBy === "RENT_LOW_HIGH") {
        return parseFloat(a.rent) - parseFloat(b.rent);
      }
      if (sortBy === "RENT_HIGH_LOW") {
        return parseFloat(b.rent) - parseFloat(a.rent);
      }
      return b.id - a.id;
    });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 min-h-screen">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-border pb-6 mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-foreground tracking-tight flex items-center gap-3">
            <FaHeart className="text-rose-500 text-3xl" />
            Saved Wishlist
          </h1>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 font-medium">
            Manage your bookmark accommodations and request stay booking applications.
          </p>
        </div>
        <button
          onClick={() => navigate("/properties")}
          className="bg-indigo-650 hover:bg-indigo-755 text-white px-5 py-3 rounded-2xl text-xs font-bold transition-all shadow-xs cursor-pointer self-start md:self-center shadow-stripe select-none"
        >
          Browse Accommodations
        </button>
      </div>

      {error && (
        <div className="mb-6 rounded-2xl border border-rose-250 bg-rose-50 dark:bg-rose-950/20 p-4 text-sm font-semibold text-rose-700 dark:text-rose-455 flex justify-between items-center">
          <span>{error}</span>
          <button
            onClick={fetchWishlist}
            className="underline hover:text-rose-900 dark:hover:text-rose-300 cursor-pointer font-bold"
          >
            Retry Fetch
          </button>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="h-72 bg-slate-200 dark:bg-slate-800 rounded-2xl"></div>
          ))}
        </div>
      ) : wishlist.length === 0 ? (
        <EmptyState
          title="Your wishlist is empty"
          description="Save accommodations you're interested in while browsing properties to keep track of them here."
        >
          <button
            onClick={() => navigate("/properties")}
            className="mt-2 bg-indigo-650 hover:bg-indigo-755 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer border border-indigo-100"
          >
            Browse Listings
          </button>
        </EmptyState>
      ) : (
        <div className="space-y-6">
          
          {/* Filters Bar */}
          <div className="bg-card border border-border rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Search Input */}
            <div className="relative w-full md:max-w-xs">
              <Input
                placeholder="Search wishlist..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 rounded-xl border border-border text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 bg-card text-foreground"
              />
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 h-3.5 w-3.5" />
            </div>

            {/* Selector Dropdowns */}
            <div className="flex flex-wrap w-full md:w-auto gap-3 items-center">
              
              <div className="flex items-center gap-1.5 text-xs text-slate-450 dark:text-slate-400 font-bold uppercase tracking-wider">
                <FaFilter />
                <span>Filters:</span>
              </div>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="rounded-xl border border-border bg-card text-foreground p-2.5 text-xs focus:outline-none select-none cursor-pointer"
              >
                <option value="ALL">All Types</option>
                <option value="HOSTEL">Hostel</option>
                <option value="PG">PG</option>
                <option value="APARTMENT">Apartment</option>
              </select>

              <select
                value={genderFilter}
                onChange={(e) => setGenderFilter(e.target.value)}
                className="rounded-xl border border-border bg-card text-foreground p-2.5 text-xs focus:outline-none select-none cursor-pointer"
              >
                <option value="ALL">All Genders</option>
                <option value="BOYS">Boys</option>
                <option value="GIRLS">Girls</option>
                <option value="UNISEX">Unisex</option>
              </select>

              <div className="flex items-center gap-1.5 text-xs text-slate-450 dark:text-slate-400 font-bold uppercase tracking-wider ml-1">
                <FaArrowDown />
                <span>Sort:</span>
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-xl border border-border bg-card text-foreground p-2.5 text-xs focus:outline-none select-none cursor-pointer"
              >
                <option value="NEWEST">Newest Added</option>
                <option value="RENT_LOW_HIGH">Rent: Low to High</option>
                <option value="RENT_HIGH_LOW">Rent: High to Low</option>
              </select>

            </div>

          </div>

          {/* Cards Grid */}
          {filteredWishlist.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-border rounded-2xl bg-card">
              <p className="text-sm font-semibold text-slate-400">No saved items match your filter filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
              {filteredWishlist.map((item) => (
                <WishlistItem
                  key={item.id}
                  property={item}
                  onRemove={handleRemove}
                />
              ))}
            </div>
          )}

        </div>
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

    </div>
  );
}

export default Wishlist;
