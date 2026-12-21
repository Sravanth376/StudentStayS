import api from "./api";

export const getProperties = async (filters = {}) => {
  const response = await api.get("/properties/", {
    params: filters,
  });
  return response.data;
};

export const getPropertyById = async (id, params = {}) => {
  const response = await api.get(`/properties/${id}/`, { params });
  return response.data;
};

export const getCampuses = async () => {
  const response = await api.get("/properties/campuses/");
  return response.data;
};

export const uploadPropertyImages = async (propertyId, formData) => {
  const response = await api.post(`/properties/${propertyId}/images/`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const deletePropertyImage = async (imageId) => {
  const response = await api.delete(`/properties/images/${imageId}/`);
  return response.data;
};

export const addProperty = async (formData) => {
  const response = await api.post("/properties/", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export const getOwnerDashboard = async () => {
  const response = await api.get("/properties/dashboard/stats/");
  return response.data;
};

export const getMyProperties = async (params = {}) => {
  const response = await api.get("/properties/dashboard/my-properties/", {
    params,
  });
  return response.data;
};

export const deleteProperty = async (id) => {
  const response = await api.delete(`/properties/${id}/`);
  return response.data;
};

export const getOwnerBookings = async () => {
  const response = await api.get("/properties/dashboard/bookings/");
  return response.data;
};

export const approveBooking = async (id) => {
  const response = await api.post(`/properties/bookings/${id}/approve/`);
  return response.data;
};

export const rejectBooking = async (id) => {
  const response = await api.post(`/properties/bookings/${id}/reject/`);
  return response.data;
};

export const updateProperty = async (id, formData) => {
  const response = await api.put(`/properties/${id}/`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

// Bookings
export const bookProperty = async (propertyId, payload = {}) => {
  const response = await api.post(`/properties/${propertyId}/book/`, payload);
  return response.data;
};

export const getMyBookings = async () => {
  const response = await api.get("/properties/bookings/");
  return response.data;
};

export const getBookingContactInfo = async (bookingId) => {
  const response = await api.get(`/properties/bookings/${bookingId}/contact/`);
  return response.data;
};

// Favorites
export const addToFavorites = async (id) => {
  const response = await api.post(`/properties/${id}/favorite/`);
  return response.data;
};

export const removeFromFavorites = async (id) => {
  const response = await api.delete(`/properties/${id}/favorite/`);
  return response.data;
};

export const getFavorites = async () => {
  const response = await api.get("/properties/favorites/");
  return response.data;
};

// Reviews
export const getPropertyReviews = async (propertyId) => {
  const response = await api.get(`/properties/${propertyId}/reviews/`);
  return response.data;
};

export const createReview = async (propertyId, reviewData) => {
  const response = await api.post(`/properties/${propertyId}/reviews/`, reviewData);
  return response.data;
};

export const updateReview = async (reviewId, reviewData) => {
  const response = await api.patch(`/properties/reviews/${reviewId}/`, reviewData);
  return response.data;
};

export const replyToReview = async (reviewId, ownerReply) => {
  const response = await api.post(`/properties/reviews/${reviewId}/reply/`, {
    owner_reply: ownerReply,
  });
  return response.data;
};

export const deleteReview = async (reviewId) => {
  const response = await api.delete(`/properties/reviews/${reviewId}/`);
  return response.data;
};
