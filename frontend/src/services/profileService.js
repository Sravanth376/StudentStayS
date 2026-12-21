import api from "./api";

// Fetch detailed profile information
export const getUserProfile = async () => {
  const response = await api.get("/accounts/profile/");
  return response.data;
};

// Update detailed profile info
export const updateUserProfile = async (profileData) => {
  const response = await api.put("/accounts/profile/", profileData);
  return response.data;
};

// Partially update profile info
export const patchUserProfile = async (profileData) => {
  const response = await api.patch("/accounts/profile/", profileData);
  return response.data;
};

// Change password securely
export const changePassword = async (passwordData) => {
  const response = await api.post("/accounts/change-password/", passwordData);
  return response.data;
};

// Upload avatar profile picture (Multipart/Form-Data format)
export const uploadAvatar = async (avatarFile) => {
  const formData = new FormData();
  formData.append("avatar", avatarFile);
  
  const response = await api.post("/accounts/upload-avatar/", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

// Submit identity verification document or ID note
export const requestVerification = async (formData) => {
  const response = await api.post("/accounts/verify-request/", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};
