import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { getUserProfile, requestVerification } from "@/services/profileService";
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
  const [verifyNote, setVerifyNote] = useState("");
  const [verifyFile, setVerifyFile] = useState(null);
  const [verifying, setVerifying] = useState(false);

  const handleSubmitVerification = async (e) => {
    e.preventDefault();
    if (!verifyNote.trim() && !verifyFile) return;
    try {
      setVerifying(true);
      const fd = new FormData();
      if (verifyNote.trim()) fd.append("verification_note", verifyNote.trim());
      if (verifyFile) fd.append("verification_document", verifyFile);
      const res = await requestVerification(fd);
      setProfileData((prev) =>
        prev
          ? {
              ...prev,
              verification_status: res.verification_status,
              is_id_verified: res.is_id_verified,
            }
          : prev
      );
      setVerifyNote("");
      setVerifyFile(null);
      setToast({ message: res.message || "Verification submitted!", type: "success" });
    } catch (err) {
      setToast({
        message: err.response?.data?.error || "Failed to submit verification.",
        type: "error",
      });
    } finally {
      setVerifying(false);
    }
  };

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

      {/* Identity Verification Section */}
      {!isAdmin && !isSuperuser && profileData && (
        <div className="mt-8 rounded-3xl border border-gray-200 dark:border-border bg-white dark:bg-card p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-gray-900 dark:text-foreground">
                Identity Verification
              </h2>
              <p className="text-xs text-gray-500">
                Verify your student or host ID to unlock a verified trust badge on reviews and listings.
              </p>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase ${
                profileData.verification_status === "VERIFIED"
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : profileData.verification_status === "PENDING"
                  ? "bg-amber-50 text-amber-700 border border-amber-200"
                  : "bg-gray-100 text-gray-600 border border-gray-200"
              }`}
            >
              {profileData.verification_status || "UNVERIFIED"}
            </span>
          </div>

          {profileData.verification_status !== "VERIFIED" && (
            <form onSubmit={handleSubmitVerification} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-500 mb-1">
                  College / Govt ID Number or Note
                </label>
                <input
                  type="text"
                  value={verifyNote}
                  onChange={(e) => setVerifyNote(e.target.value)}
                  placeholder="e.g. SRKR Roll No / Aadhaar last 4"
                  className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs font-semibold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-500 mb-1">
                  ID Document Image (Optional)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setVerifyFile(e.target.files?.[0] || null)}
                  className="w-full rounded-xl border border-gray-200 px-3 py-1.5 text-xs"
                />
              </div>
              <button
                type="submit"
                disabled={verifying}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold text-xs px-5 py-2.5 rounded-xl cursor-pointer"
              >
                {verifying ? "Submitting..." : "Submit for Verification"}
              </button>
            </form>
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

export default Profile;
