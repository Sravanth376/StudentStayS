import { useEffect, useState } from "react";
import { getMyProperties } from "@/services/propertyService";
import ProfileSidebar from "./ProfileSidebar";
import PersonalInfoForm from "./PersonalInfoForm";
import SecurityForm from "./SecurityForm";
import { FaHome, FaStar, FaListAlt, FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function OwnerProfileView({ profileData, onUpdateSuccess }) {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        const data = await getMyProperties();
        setProperties(data.results || data);
      } catch (err) {
        console.error("Failed to load owner properties:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  const recentProperties = properties.slice(0, 3);
  const metadata = profileData?.role_metadata || {};

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      
      {/* Sidebar Area */}
      <div className="space-y-6">
        <ProfileSidebar profileData={profileData} onUploadSuccess={onUpdateSuccess} />
        
        {/* Vitals Summary Widget */}
        <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm space-y-4">
          <h4 className="text-xs font-black text-gray-900 uppercase tracking-tight">Host Vitals</h4>
          <div className="grid grid-cols-2 gap-3 text-center">
            
            <div className="bg-indigo-50/50 p-2.5 rounded-2xl border border-indigo-100/50">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Listings</span>
              <span className="text-lg font-black text-indigo-650 mt-0.5 block">
                {metadata.properties_listed || properties.length}
              </span>
            </div>

            <div className="bg-emerald-50/50 p-2.5 rounded-2xl border border-emerald-100/50">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Active</span>
              <span className="text-lg font-black text-emerald-650 mt-0.5 block">
                {metadata.active_properties || 0}
              </span>
            </div>

            <div className="bg-amber-50/50 p-2.5 rounded-2xl border border-amber-100/50">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Bookings</span>
              <span className="text-lg font-black text-amber-650 mt-0.5 block">
                {metadata.bookings_received || 0}
              </span>
            </div>

            <div className="bg-rose-50/50 p-2.5 rounded-2xl border border-rose-100/50">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Rating</span>
              <span className="text-lg font-black text-rose-650 mt-0.5 block flex items-center justify-center gap-0.5">
                <FaStar className="h-3 w-3 text-amber-500 fill-amber-500" />
                {metadata.average_rating || "N/A"}
              </span>
            </div>

          </div>
        </div>

      </div>

      {/* Main Body */}
      <div className="lg:col-span-3 space-y-8 animate-in fade-in duration-200">
        
        {/* Personal Details */}
        <PersonalInfoForm profileData={profileData} onUpdateSuccess={onUpdateSuccess} />

        {/* Recent Listings Preview List */}
        <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-tight flex items-center gap-2">
              <FaHome className="text-indigo-650" />
              Recent Properties Listed
            </h3>
            {properties.length > 0 && (
              <button
                onClick={() => navigate("/owner/dashboard")}
                className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-650 hover:text-indigo-750 transition-colors flex items-center gap-1 cursor-pointer"
              >
                Go to Dashboard
                <FaArrowRight className="h-3 w-3" />
              </button>
            )}
          </div>

          {loading ? (
            <div className="h-16 bg-gray-100 rounded-xl w-full animate-pulse"></div>
          ) : recentProperties.length === 0 ? (
            <p className="text-xs text-gray-450 italic">No accommodations listed yet.</p>
          ) : (
            <div className="divide-y divide-gray-100">
              {recentProperties.map((p) => (
                <div key={p.id} className="flex justify-between items-center py-3 first:pt-0 last:pb-0">
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-bold text-gray-800">{p.title}</h4>
                    <span className="text-[10px] text-gray-400 font-semibold">{p.address}, {p.city}</span>
                  </div>
                  <span className="text-xs font-extrabold text-indigo-650">₹{parseFloat(p.rent).toLocaleString()} / mo</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Security Password Form */}
        <SecurityForm />

      </div>

    </div>
  );
}

export default OwnerProfileView;
