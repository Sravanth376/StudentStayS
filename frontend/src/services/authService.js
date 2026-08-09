import axios from "axios";
import api from "./api";

const API_URL = `${import.meta.env.VITE_API_URL}/accounts`;

export const loginUser = async (email, password) => {
  const response = await axios.post(`${API_URL}/login/`, {
    email,
    password,
  });

  return response.data;
};

export const getCurrentUserProfile = async () => {
  const response = await api.get("/accounts/me/");
  return response.data;
};

export const registerUser = async (userData) => {
  const response = await axios.post(`${API_URL}/register/`, userData);
  return response.data;
};