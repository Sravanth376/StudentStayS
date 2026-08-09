import ProfileSidebar from "./ProfileSidebar";
import PersonalInfoForm from "./PersonalInfoForm";
import SecurityForm from "./SecurityForm";
import { FaHeart, FaShieldAlt, FaListAlt, FaCompass, FaArrowRight, FaServer } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function SuperuserProfileView({ profileData, onUpdateSuccess }) {
  const navigate = useNavigate();
  const metadata = profileData?.role_metadata || {};

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      
      {/* Sidebar Area */}
      <div className="space-y-6">
        <ProfileSidebar profileData={profileData} onUploadSuccess={onUpdateSuccess} />
        
        {/* Vitals Summary Widget */}
        <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm space-y-4">
          <h4 className="text-xs font-black text-gray-900 uppercase tracking-tight font-extrabold text-indigo-650">Developer Panel</h4>
          
          <div className="grid grid-cols-2 gap-3 text-center">
            
            <div className="bg-indigo-50/50 p-2.5 rounded-2xl border border-indigo-100/50">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Users</span>
              <span className="text-lg font-black text-indigo-650 mt-0.5 block">{metadata.total_users || 0}</span>
            </div>

            <div className="bg-emerald-50/50 p-2.5 rounded-2xl border border-emerald-100/50">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Stays</span>
              <span className="text-lg font-black text-emerald-650 mt-0.5 block">{metadata.total_properties || 0}</span>
            </div>

            <div className="bg-amber-50/50 p-2.5 rounded-2xl border border-amber-100/50">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Bookings</span>
              <span className="text-lg font-black text-amber-650 mt-0.5 block">{metadata.total_bookings || 0}</span>
            </div>

            <div className="bg-pink-50/50 p-2.5 rounded-2xl border border-pink-100/50">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Audit Logs</span>
              <span className="text-lg font-black text-pink-650 mt-0.5 block">{metadata.audit_logs_count || 0}</span>
            </div>

          </div>
        </div>

      </div>

      {/* Main Body */}
      <div className="lg:col-span-3 space-y-8 animate-in fade-in duration-200">
        
        {/* Personal Details */}
        <PersonalInfoForm profileData={profileData} onUpdateSuccess={onUpdateSuccess} />

        {/* Diagnostic Options Card */}
        <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-5">
          
          <div className="border border-gray-100 p-4.5 rounded-2xl space-y-3 hover:border-indigo-250 transition-all">
            <div className="flex items-center gap-2">
              <FaServer className="text-indigo-600 h-4 w-4" />
              <h4 className="text-xs font-black text-gray-800 uppercase tracking-tight">System Latency & Telemetry</h4>
            </div>
            <p className="text-[10px] text-gray-450 leading-relaxed font-medium">Verify CPU usage, memory levels, database latency tests, and Python environment logs.</p>
            <button
              onClick={() => navigate("/admin/dashboard?tab=health")}
              className="text-[10px] font-bold text-indigo-650 hover:underline flex items-center gap-1 cursor-pointer pt-1"
            >
              Verify Telemetry
              <FaArrowRight className="h-2.5 w-2.5" />
            </button>
          </div>

          <div className="border border-gray-100 p-4.5 rounded-2xl space-y-3 hover:border-pink-250 transition-all">
            <div className="flex items-center gap-2">
              <FaShieldAlt className="text-pink-500 h-4 w-4" />
              <h4 className="text-xs font-black text-gray-800 uppercase tracking-tight">Audit Operations Logs</h4>
            </div>
            <p className="text-[10px] text-gray-450 leading-relaxed font-medium">Trace chronologically user access changes, property deletion warnings, and moderation audits.</p>
            <button
              onClick={() => navigate("/admin/dashboard?tab=logs")}
              className="text-[10px] font-bold text-pink-650 hover:underline flex items-center gap-1 cursor-pointer pt-1"
            >
              Trace Logs
              <FaArrowRight className="h-2.5 w-2.5" />
            </button>
          </div>

        </div>

        {/* Security Password Form */}
        <SecurityForm />

      </div>

    </div>
  );
}

export default SuperuserProfileView;
