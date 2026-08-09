import { createContext, useContext, useState, useEffect } from "react";
import { getCurrentUserProfile, loginUser } from "@/services/authService";
import { saveTokens, logout as clearTokens, getAccessToken } from "@/services/tokenService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = async () => {
    try {
      const profile = await getCurrentUserProfile();
      setUser(profile);
      return profile;
    } catch (err) {
      console.error("Failed to refresh profile:", err);
      logout();
      throw err;
    }
  };

  const updateUser = (updatedFields) => {
    setUser((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        ...updatedFields,
      };
    });
  };

  const login = async (email, password) => {
    const data = await loginUser(email, password);
    saveTokens(data.access, data.refresh);
    const profile = await getCurrentUserProfile();
    setUser(profile);
    return profile;
  };

  const logout = () => {
    clearTokens();
    setUser(null);
  };

  useEffect(() => {
    const initializeAuth = async () => {
      const token = getAccessToken();
      if (token) {
        try {
          await refreshProfile();
        } catch (err) {
          console.error("Session initialization failed:", err);
        }
      }
      setLoading(false);
    };
    initializeAuth();
  }, []);

  const isAuthenticated = !!user;
  const isOwner = user?.role === "owner";
  const isStudent = user?.role === "student";
  const isAdmin = user?.role === "admin";
  const isSuperuser = !!user?.is_superuser;
  const isStaff = !!user?.is_staff;

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        refreshProfile,
        updateUser,
        isAuthenticated,
        isOwner,
        isStudent,
        isAdmin,
        isSuperuser,
        isStaff,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
export default AuthContext;
