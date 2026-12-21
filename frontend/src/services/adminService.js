import api from "./api";

// Fetch platform statistics and last 6 months trends
export const getAdminStats = async () => {
  const response = await api.get("/admin/stats/");
  return response.data;
};

// Fetch, search, filter, and paginate users
export const getAdminUsers = async (params = {}) => {
  const response = await api.get("/admin/users/", { params });
  return response.data;
};

// Toggle a user's active/inactive status
export const toggleUserActive = async (id) => {
  const response = await api.post(`/admin/users/${id}/toggle-active/`);
  return response.data;
};

// Verify or reject a user ID
export const verifyAdminUser = async (id, status = "VERIFIED", notes = "") => {
  const response = await api.post(`/admin/users/${id}/verify/`, { status, notes });
  return response.data;
};

// Delete a user
export const deleteAdminUser = async (id) => {
  const response = await api.delete(`/admin/users/${id}/`);
  return response.data;
};

// Fetch, search, filter, and paginate properties
export const getAdminProperties = async (params = {}) => {
  const response = await api.get("/admin/properties/", { params });
  return response.data;
};

// Delete a property
export const deleteAdminProperty = async (id) => {
  const response = await api.delete(`/admin/properties/${id}/`);
  return response.data;
};

// Verify or reject a property listing
export const verifyAdminProperty = async (id, status = "VERIFIED", notes = "") => {
  const response = await api.post(`/admin/properties/${id}/verify/`, { status, notes });
  return response.data;
};

// Fetch, search, filter, and paginate bookings
export const getAdminBookings = async (params = {}) => {
  const response = await api.get("/admin/bookings/", { params });
  return response.data;
};

// Admin approve booking request
export const approveAdminBooking = async (id) => {
  const response = await api.post(`/admin/bookings/${id}/approve/`);
  return response.data;
};

// Admin reject booking request
export const rejectAdminBooking = async (id) => {
  const response = await api.post(`/admin/bookings/${id}/reject/`);
  return response.data;
};

// Fetch, search, and paginate reviews
export const getAdminReviews = async (params = {}) => {
  const response = await api.get("/admin/reviews/", { params });
  return response.data;
};

// Delete a review
export const deleteAdminReview = async (id) => {
  const response = await api.delete(`/admin/reviews/${id}/`);
  return response.data;
};

// Fetch platform settings and database statistics
export const getAdminSettings = async () => {
  const response = await api.get("/admin/settings/");
  return response.data;
};
