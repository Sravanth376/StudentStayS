import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { getUserProfile } from "@/services/profileService";
import StudentProfileView from "@/components/profile/StudentProfileView";
import OwnerProfileView from "@/components/profile/OwnerProfileView";
import AdminProfileView from "@/components/profile/AdminProfileView";
import SuperuserProfileView from "@/components/profile/SuperuserProfileView";
import Toast from "@/components/common/Toast";

function Profile() {
  const { isOwner, isAdmin, isSuperuser } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const fetchProfileDetails = async () => {
    try {
      setLoading(true);
      const data = await getUserProfile();
      setProfileData(data);
    } catch (err) {
      console.error(err);
      setToast({ message: "Failed to retrieve profile details.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfileDetails();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12 min-h-screen space-y-8 animate-pulse">
        <div className="h-8 bg-gray-250 rounded-2xl w-48"></div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="h-64 bg-gray-200 rounded-3xl"></div>
          <div className="lg:col-span-3 space-y-6">
            <div className="h-48 bg-gray-200 rounded-3xl"></div>
            <div className="h-48 bg-gray-200 rounded-3xl"></div>
          </div>
        </div>
      </div>
    );
  }

  // Orchestrate layout routing based on authenticated user credentials
  const renderProfileLayout = () => {
    if (isSuperuser) {
      return (
        <SuperuserProfileView
          profileData={profileData}
          onUpdateSuccess={setProfileData}
        />
      );
    }
    if (isAdmin) {
      return (
        <AdminProfileView
          profileData={profileData}
          onUpdateSuccess={setProfileData}
        />
      );
    }
    if (isOwner) {
      return (
        <OwnerProfileView
          profileData={profileData}
          onUpdateSuccess={setProfileData}
        />
      );
    }
    return (
      <StudentProfileView
        profileData={profileData}
        onUpdateSuccess={setProfileData}
      />
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 min-h-screen">
      
      {/* Page Header */}
      <div className="border-b border-gray-150 pb-6 mb-8">
        <h1 className="text-4xl font-extrabold text-gray-950 tracking-tight">Account Settings</h1>
        <p className="mt-1.5 text-sm text-gray-500 font-medium">
          Manage your personal identifiers, profile visibility settings, and platform credentials.
        </p>
      </div>

      {/* Render layout component */}
      {renderProfileLayout()}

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

export default Profile;
