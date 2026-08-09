import { useState } from "react";
import { uploadAvatar } from "@/services/profileService";
import { FaCamera, FaTrash, FaRegCheckCircle, FaStar } from "react-icons/fa";
import Toast from "@/components/common/Toast";

function ProfileSidebar({ profileData, onUploadSuccess }) {
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate size limit (2MB)
    if (file.size > 2 * 1024 * 1024) {
      showToast("Image size must be less than 2MB.", "error");
      return;
    }

    // Validate type limit
    if (!["image/png", "image/jpeg", "image/jpg"].includes(file.type)) {
      showToast("Only JPG, JPEG, and PNG formats are supported.", "error");
      return;
    }

    try {
      setUploading(true);
      const updated = await uploadAvatar(file);
      onUploadSuccess(updated);
      showToast("Avatar image updated successfully.", "success");
    } catch (err) {
      console.error(err);
      showToast("Failed to upload avatar image.", "error");
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteAvatar = async () => {
    try {
      setUploading(true);
      // Backend handles setting avatar to null inside uploadAvatar view when no file is passed, or we can upload a null/empty file
      // Wait, let's check how delete avatar is implemented in original views.py/Profile.jsx!
      // In original Profile.jsx:
      // const updated = await uploadAvatar(null);
      const updated = await uploadAvatar(null);
      onUploadSuccess(updated);
      showToast("Avatar image removed successfully.", "success");
    } catch (err) {
      console.error(err);
      showToast("Failed to delete avatar image.", "error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm flex flex-col items-center text-center space-y-5">
      
      {/* Avatar Image container */}
      <div className="h-32 w-32 rounded-full bg-slate-50 border-2 border-indigo-100 relative group overflow-hidden">
        {profileData?.profile?.avatar_url ? (
          <img
            src={profileData.profile.avatar_url}
            alt="User avatar"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center font-black text-4xl text-indigo-350 bg-indigo-50/50">
            {profileData?.first_name?.[0]?.toUpperCase() || profileData?.email?.[0]?.toUpperCase()}
          </div>
        )}

        {/* Camera Hover Trigger */}
        <label className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-all duration-200">
          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            disabled={uploading}
            className="hidden"
          />
          <FaCamera className="h-6 w-6 text-white" />
        </label>
      </div>

      {/* Avatar removal button */}
      {profileData?.profile?.avatar_url && (
        <button
          onClick={handleDeleteAvatar}
          disabled={uploading}
          className="text-xs font-bold text-rose-500 hover:text-rose-600 transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
        >
          <FaTrash className="h-3 w-3" />
          Remove Photo
        </button>
      )}

      {/* User Info labels */}
      <div className="space-y-1">
        <h3 className="font-black text-lg text-gray-900 leading-tight flex items-center justify-center gap-1.5">
          {profileData?.first_name} {profileData?.last_name}
          {profileData?.is_active && (
            <FaRegCheckCircle className="text-emerald-500 h-4 w-4" title="Verified Account" />
          )}
        </h3>
        <span className="text-[10px] font-black uppercase tracking-widest text-indigo-650 bg-indigo-50/60 border border-indigo-100 px-3 py-1 rounded-full inline-block">
          {profileData?.role}
        </span>
      </div>

      <div className="w-full pt-4 border-t border-gray-100 text-xs text-gray-500 space-y-2">
        <div className="flex justify-between font-medium">
          <span>Joined Stay</span>
          <span className="font-bold text-gray-800">
            {profileData?.date_joined ? new Date(profileData.date_joined).toLocaleDateString(undefined, { year: 'numeric', month: 'short' }) : "N/A"}
          </span>
        </div>
        <div className="flex justify-between font-medium">
          <span>Registered Email</span>
          <span className="font-bold text-gray-800 truncate max-w-[150px]">{profileData?.email}</span>
        </div>
      </div>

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

export default ProfileSidebar;
