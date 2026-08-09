import ProfileSidebar from "./ProfileSidebar";
import PersonalInfoForm from "./PersonalInfoForm";
import SecurityForm from "./SecurityForm";
import { FaUserShield, FaClipboardList, FaUsers, FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function AdminProfileView({ profileData, onUpdateSuccess }) {
  const navigate = useNavigate();
  const metadata = profileData?.role_metadata || {};

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      
      {/* Sidebar Area */}
      <div className="space-y-6">
        <ProfileSidebar profileData={profileData} onUploadSuccess={onUpdateSuccess} />
        
        {/* Vitals Summary Widget */}
        <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm space-y-4">
          <h4 className="text-xs font-black text-gray-900 uppercase tracking-tight">Admin Vitals</h4>
          <div className="space-y-3">
            
            <div className="flex items-center justify-between bg-indigo-50/50 p-3 rounded-2xl border border-indigo-100/50">
              <div className="flex items-center gap-2">
                <FaUsers className="text-indigo-600 h-4 w-4" />
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Managed Users</span>
              </div>
              <span className="text-sm font-black text-indigo-650">{metadata.managed_users || 0}</span>
            </div>

            <div className="flex items-center justify-between bg-emerald-50/50 p-3 rounded-2xl border border-emerald-100/50">
              <div className="flex items-center gap-2">
                <FaClipboardList className="text-emerald-600 h-4 w-4" />
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Properties</span>
              </div>
              <span className="text-sm font-black text-emerald-650">{metadata.managed_listings || 0}</span>
            </div>

            <div className="flex items-center justify-between bg-amber-50/50 p-3 rounded-2xl border border-amber-100/50">
              <div className="flex items-center gap-2">
                <FaUserShield className="text-amber-600 h-4 w-4" />
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Reviews Audited</span>
              </div>
              <span className="text-sm font-black text-amber-650">{metadata.reports_processed || 0}</span>
            </div>

          </div>
        </div>

      </div>

      {/* Main Body */}
      <div className="lg:col-span-3 space-y-8 animate-in fade-in duration-200">
        
        {/* Personal Details */}
        <PersonalInfoForm profileData={profileData} onUpdateSuccess={onUpdateSuccess} />

        {/* Dashboard Shortcut Card */}
        <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <h4 className="text-sm font-black text-gray-900 uppercase tracking-tight">Admin Moderation Console</h4>
            <p className="text-xs text-gray-450 font-medium">Access listing approvals, review moderation tools, and registration controls.</p>
          </div>
          <button
            onClick={() => navigate("/admin/dashboard")}
            className="flex items-center gap-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-705 px-4.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer border border-indigo-100"
          >
            Open Dashboard
            <FaArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Security Password Form */}
        <SecurityForm />

      </div>

    </div>
  );
}

export default AdminProfileView;
