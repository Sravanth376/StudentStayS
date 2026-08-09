import { useEffect, useState } from "react";
import { getMyBookings, getFavorites, removeFromFavorites } from "@/services/propertyService";
import ProfileSidebar from "./ProfileSidebar";
import PersonalInfoForm from "./PersonalInfoForm";
import SecurityForm from "./SecurityForm";
import BookingItem from "@/components/student/BookingItem";
import WishlistItem from "@/components/student/WishlistItem";
import ContactHostModal from "@/components/student/ContactHostModal";
import EmptyState from "@/components/owner/EmptyState";
import { FaListAlt, FaRegBookmark, FaArrowRight, FaCompass } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function StudentProfileView({ profileData, onUpdateSuccess }) {
  const [bookings, setBookings] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeBookingInfo, setActiveBookingInfo] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPreviews = async () => {
      try {
        setLoading(true);
        const [bookingsRes, wishlistRes] = await Promise.all([
          getMyBookings(),
          getFavorites()
        ]);
        setBookings(bookingsRes.results || []);
        setWishlist(wishlistRes.results || []);
      } catch (err) {
        console.error("Failed to load previews inside student profile:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPreviews();
  }, []);

  const handleRemoveWishlist = async (id) => {
    try {
      await removeFromFavorites(id);
      setWishlist((prev) => prev.filter((item) => item.id !== id));
      // Refresh parent to sync metadata counter
      const updatedProfile = {
        ...profileData,
        role_metadata: {
          ...profileData.role_metadata,
          saved_wishlists_count: Math.max(0, (profileData.role_metadata?.saved_wishlists_count || 1) - 1)
        }
      };
      onUpdateSuccess(updatedProfile);
    } catch (err) {
      console.error(err);
    }
  };

  const recentBookings = bookings.slice(0, 3);
  const recentWishlist = wishlist.slice(0, 3);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      
      {/* Sidebar cards */}
      <div className="space-y-6">
        <ProfileSidebar profileData={profileData} onUploadSuccess={onUpdateSuccess} />
        
        {/* Statistics cards widget */}
        <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm space-y-4">
          <h4 className="text-xs font-black text-gray-900 uppercase tracking-tight">Student Vitals</h4>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-indigo-50/50 p-3 rounded-2xl border border-indigo-100/50 text-center">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Bookings</span>
              <span className="text-xl font-black text-indigo-650 mt-0.5 block">
                {profileData?.role_metadata?.bookings_count || bookings.length}
              </span>
            </div>
            <div className="bg-pink-50/50 p-3 rounded-2xl border border-pink-100/50 text-center">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Wishlist</span>
              <span className="text-xl font-black text-pink-650 mt-0.5 block">
                {profileData?.role_metadata?.saved_wishlists_count || wishlist.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Forms & Lists */}
      <div className="lg:col-span-3 space-y-8 animate-in fade-in duration-200">
        
        {/* Personal Details */}
        <PersonalInfoForm profileData={profileData} onUpdateSuccess={onUpdateSuccess} />

        {/* Recent Activity: Bookings & Wishlist Previews */}
        <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm space-y-6">
          
          {/* Recent Bookings */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-gray-900 uppercase tracking-tight flex items-center gap-2">
                <FaListAlt className="text-indigo-600" />
                Recent Stay Requests
              </h3>
              {bookings.length > 0 && (
                <button
                  onClick={() => navigate("/student/dashboard")}
                  className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600 hover:text-indigo-750 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  View All ({bookings.length})
                  <FaArrowRight className="h-3 w-3" />
                </button>
              )}
            </div>

            {loading ? (
              <div className="h-16 bg-gray-100 rounded-xl w-full animate-pulse"></div>
            ) : recentBookings.length === 0 ? (
              <p className="text-xs text-gray-450 italic">No bookings placed yet.</p>
            ) : (
              <div className="space-y-3">
                {recentBookings.map((b) => (
                  <BookingItem key={b.id} booking={b} onContactHost={setActiveBookingInfo} />
                ))}
              </div>
            )}
          </div>

          {/* Recent Saved Wishlist */}
          <div className="space-y-4 pt-6 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-gray-900 uppercase tracking-tight flex items-center gap-2">
                <FaRegBookmark className="text-pink-500" />
                Recent Saved Wishlist
              </h3>
              {wishlist.length > 0 && (
                <button
                  onClick={() => navigate("/wishlist")}
                  className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-650 hover:text-indigo-750 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  Manage Wishlist ({wishlist.length})
                  <FaArrowRight className="h-3 w-3" />
                </button>
              )}
            </div>

            {loading ? (
              <div className="h-28 bg-gray-100 rounded-xl w-full animate-pulse"></div>
            ) : recentWishlist.length === 0 ? (
              <p className="text-xs text-gray-450 italic">No saved wishlist bookmarks yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {recentWishlist.map((item) => (
                  <WishlistItem key={item.id} property={item} onRemove={handleRemoveWishlist} />
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Security Password Form */}
        <SecurityForm />

      </div>

      {/* Host secure contact info modal dialog */}
      <ContactHostModal
        isOpen={activeBookingInfo !== null}
        booking={activeBookingInfo}
        onClose={() => setActiveBookingInfo(null)}
      />

    </div>
  );
}

export default StudentProfileView;
