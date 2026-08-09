import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { getMyBookings, getFavorites, removeFromFavorites } from "@/services/propertyService";
import BookingItem from "@/components/student/BookingItem";
import WishlistItem from "@/components/student/WishlistItem";
import ContactHostModal from "@/components/student/ContactHostModal";
import EmptyState from "@/components/owner/EmptyState";
import Toast from "@/components/common/Toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  FaListAlt, 
  FaHeart, 
  FaCheckCircle, 
  FaHourglassHalf, 
  FaArrowRight,
  FaCompass,
  FaUserCog
} from "react-icons/fa";

function StudentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeBookingInfo, setActiveBookingInfo] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  const loadDashboardData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      
      const [bookingsRes, wishlistRes] = await Promise.all([
        getMyBookings(),
        getFavorites(),
      ]);

      setBookings(bookingsRes.results || []);
      setWishlist(wishlistRes.results || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load dashboard data. Please verify your connection.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  const handleRemoveWishlist = async (id) => {
    try {
      await removeFromFavorites(id);
      setWishlist((prev) => prev.filter((item) => item.id !== id));
      showToast("Removed from saved wishlist", "success");
    } catch (err) {
      console.error(err);
      showToast("Failed to remove item", "error");
    }
  };

  const stats = {
    total: bookings.length,
    approved: bookings.filter((b) => b.status === "APPROVED").length,
    pending: bookings.filter((b) => b.status === "PENDING").length,
    saved: wishlist.length,
  };

  const metricsCards = [
    {
      label: "Total Applications",
      value: stats.total,
      icon: <FaListAlt className="text-indigo-650 dark:text-indigo-400 h-5.5 w-5.5" />,
      bg: "bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100/50 dark:border-indigo-900/50",
    },
    {
      label: "Approved Requests",
      value: stats.approved,
      icon: <FaCheckCircle className="text-emerald-650 dark:text-emerald-400 h-5.5 w-5.5" />,
      bg: "bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100/50 dark:border-emerald-900/50",
    },
    {
      label: "Pending Requests",
      value: stats.pending,
      icon: <FaHourglassHalf className="text-amber-655 dark:text-amber-400 h-5.5 w-5.5" />,
      bg: "bg-amber-50 dark:bg-amber-950/40 border border-amber-100/50 dark:border-amber-900/50",
    },
    {
      label: "Wishlisted Listings",
      value: stats.saved,
      icon: <FaHeart className="text-rose-650 dark:text-rose-400 h-5.5 w-5.5" />,
      bg: "bg-rose-50 dark:bg-rose-950/40 border border-rose-100/50 dark:border-rose-900/50",
    },
  ];

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12 min-h-screen space-y-8 animate-pulse">
        <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-2xl w-48"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="h-24 bg-slate-200 dark:bg-slate-800 rounded-2xl"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded-xl w-36"></div>
            <div className="h-28 bg-slate-200 dark:bg-slate-800 rounded-2xl w-full"></div>
          </div>
          <div className="h-48 bg-slate-200 dark:bg-slate-800 rounded-2xl w-full"></div>
        </div>
      </div>
    );
  }

  const recentBookings = bookings.slice(0, 3);
  const recentWishlist = wishlist.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 min-h-screen">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-border pb-6 mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-foreground tracking-tight">Student Portal</h1>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 font-medium">
            Welcome back, <span className="text-foreground font-bold">{user?.email?.split("@")[0]}</span>. Monitor your booking status or manage favorites.
          </p>
        </div>
        <button
          onClick={() => navigate("/properties")}
          className="bg-indigo-650 hover:bg-indigo-755 text-white px-5 py-3 rounded-2xl text-xs font-bold transition-all shadow-xs cursor-pointer self-start md:self-center select-none shadow-stripe"
        >
          Browse Accommodations
        </button>
      </div>

      {error && (
        <div className="mb-6 rounded-2xl border border-rose-250 bg-rose-50 dark:bg-rose-950/20 p-4 text-sm font-semibold text-rose-700 dark:text-rose-400 flex justify-between items-center animate-in fade-in duration-200">
          <span>{error}</span>
          <button
            onClick={loadDashboardData}
            className="underline hover:text-rose-900 dark:hover:text-rose-300 cursor-pointer font-bold"
          >
            Retry Sync
          </button>
        </div>
      )}

      <div className="space-y-8">
        
        {/* Metrics summary grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metricsCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-card border border-border rounded-2xl p-5 shadow-2xs flex items-center justify-between hover:shadow-xs hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{card.label}</span>
                <p className="text-2xl font-black text-foreground leading-tight">{card.value}</p>
              </div>
              <div className={`p-3 rounded-xl ${card.bg}`}>{card.icon}</div>
            </div>
          ))}
        </div>

        {/* Dashboard Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Recent Bookings list */}
          <div className="lg:col-span-2 space-y-6">
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black text-foreground tracking-tight">Recent Bookings</h3>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mt-0.5">Your latest housing applications</p>
                </div>
              </div>

              {recentBookings.length === 0 ? (
                <EmptyState
                  title="No booking applications placed"
                  description="You haven't requested any property bookings. Browse our collection of Hostels, PGs, and Apartments to request your stay."
                >
                  <button
                    onClick={() => navigate("/properties")}
                    className="mt-2 bg-indigo-650 hover:bg-indigo-755 text-white px-5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer border border-indigo-100"
                  >
                    Browse Stays
                  </button>
                </EmptyState>
              ) : (
                <div className="space-y-4">
                  {recentBookings.map((booking) => (
                    <BookingItem
                      key={booking.id}
                      booking={booking}
                      onContactHost={setActiveBookingInfo}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Recent Wishlist Preview */}
            <div className="space-y-4 pt-4 border-t border-border">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black text-foreground tracking-tight">Recent Saved Wishlist</h3>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mt-0.5">Bookmarks from properties search list</p>
                </div>
                {wishlist.length > 0 && (
                  <button
                    onClick={() => navigate("/wishlist")}
                    className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-indigo-650 dark:text-indigo-400 hover:text-indigo-750 transition-colors cursor-pointer"
                  >
                    Manage Wishlist
                    <FaArrowRight className="h-3 w-3" />
                  </button>
                )}
              </div>

              {recentWishlist.length === 0 ? (
                <EmptyState
                  title="Your saved list is empty"
                  description="Keep track of hostels and apartments by wishlisting them on property pages."
                />
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {recentWishlist.map((item) => (
                    <WishlistItem
                      key={item.id}
                      property={item}
                      onRemove={handleRemoveWishlist}
                    />
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Quick actions panel */}
          <div className="space-y-6">
            
            <Card className="rounded-3xl border border-border shadow-sm bg-card overflow-hidden">
              <CardHeader className="p-6 border-b border-border">
                <CardTitle className="text-sm font-black text-foreground tracking-tight uppercase">Quick Tasks Panel</CardTitle>
              </CardHeader>
              <CardContent className="p-6 flex flex-col gap-3">
                
                <button
                  onClick={() => navigate("/properties")}
                  className="w-full flex items-center justify-between p-3.5 border border-border hover:border-indigo-450 hover:bg-indigo-50/20 dark:hover:bg-indigo-950/20 text-slate-700 dark:text-slate-300 hover:text-indigo-850 dark:hover:text-indigo-400 rounded-2xl transition-all cursor-pointer select-none text-left"
                >
                  <div className="flex items-center gap-3">
                    <FaCompass className="text-indigo-600 dark:text-indigo-400 h-4 w-4" />
                    <div>
                      <div className="text-xs font-bold leading-tight">Find Accommodations</div>
                      <div className="text-[8px] text-slate-400 dark:text-slate-500 font-semibold mt-0.5">Discover hostels, PGs, and apartments</div>
                    </div>
                  </div>
                  <FaArrowRight className="text-slate-400 dark:text-slate-500 h-3.5 w-3.5" />
                </button>

                <button
                  onClick={() => navigate("/wishlist")}
                  className="w-full flex items-center justify-between p-3.5 border border-border hover:border-rose-450 hover:bg-rose-50/20 dark:hover:bg-rose-950/20 text-slate-700 dark:text-slate-300 hover:text-rose-850 dark:hover:text-rose-400 rounded-2xl transition-all cursor-pointer select-none text-left"
                >
                  <div className="flex items-center gap-3">
                    <FaHeart className="text-rose-500 dark:text-rose-400 h-4 w-4" />
                    <div>
                      <div className="text-xs font-bold leading-tight">Saved Wishlist ({wishlist.length})</div>
                      <div className="text-[8px] text-slate-400 dark:text-slate-500 font-semibold mt-0.5">View and filter wishlisted properties</div>
                    </div>
                  </div>
                  <FaArrowRight className="text-slate-400 dark:text-slate-500 h-3.5 w-3.5" />
                </button>

                <button
                  onClick={() => navigate("/profile")}
                  className="w-full flex items-center justify-between p-3.5 border border-border hover:border-emerald-450 hover:bg-emerald-50/20 dark:hover:bg-emerald-950/20 text-slate-700 dark:text-slate-300 hover:text-emerald-850 dark:hover:text-emerald-400 rounded-2xl transition-all cursor-pointer select-none text-left"
                >
                  <div className="flex items-center gap-3">
                    <FaUserCog className="text-emerald-600 dark:text-emerald-400 h-4 w-4" />
                    <div>
                      <div className="text-xs font-bold leading-tight">Account Profile</div>
                      <div className="text-[8px] text-slate-400 dark:text-slate-500 font-semibold mt-0.5">Update personal info and details</div>
                    </div>
                  </div>
                  <FaArrowRight className="text-slate-400 dark:text-slate-500 h-3.5 w-3.5" />
                </button>

              </CardContent>
            </Card>

          </div>

        </div>

      </div>

      <ContactHostModal
        isOpen={activeBookingInfo !== null}
        booking={activeBookingInfo}
        onClose={() => setActiveBookingInfo(null)}
      />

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

export default StudentDashboard;