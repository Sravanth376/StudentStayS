import { createContext, useContext, useState, useEffect } from "react";
import { getCurrentUserProfile, loginUser } from "@/services/authService";
import { saveTokens, logout as clearTokens, getAccessToken } from "@/services/tokenService";

const AuthContext = createContext(null);

const DEMO_OWNER_CREDENTIALS = {
  email: "owner@demo.local",
  password: "demo123",
};

const DEMO_OWNER_STORAGE_KEY = "studentstay_demo_owner";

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
    const normalizedEmail = (email || "").trim().toLowerCase();

    // Temporary demo fallback for the project review window while the Render DB is suspended.
    // Keep the original API-based login flow as a comment below for quick restoration later.
    if (normalizedEmail === DEMO_OWNER_CREDENTIALS.email && password === DEMO_OWNER_CREDENTIALS.password) {
      const demoUser = {
        id: 999,
        email: DEMO_OWNER_CREDENTIALS.email,
        role: "owner",
        first_name: "Demo",
        last_name: "Owner",
        phone: "+91 98765 43210",
        is_superuser: false,
        is_staff: false,
      };

      localStorage.setItem(DEMO_OWNER_STORAGE_KEY, JSON.stringify(demoUser));
      setUser(demoUser);
      return demoUser;
    }

    // Original login code retained for restoration:
    // const data = await loginUser(email, password);
    // saveTokens(data.access, data.refresh);
    // const profile = await getCurrentUserProfile();
    // setUser(profile);
    // return profile;

    const data = await loginUser(email, password);
    saveTokens(data.access, data.refresh);
    const profile = await getCurrentUserProfile();
    setUser(profile);
    return profile;
  };

  const logout = () => {
    clearTokens();
    localStorage.removeItem(DEMO_OWNER_STORAGE_KEY);
    setUser(null);
  };

  useEffect(() => {
    const initializeAuth = async () => {
      const demoOwnerSession = localStorage.getItem(DEMO_OWNER_STORAGE_KEY);
      if (demoOwnerSession) {
        try {
          setUser(JSON.parse(demoOwnerSession));
        } catch (error) {
          console.error("Failed to restore demo owner session:", error);
          localStorage.removeItem(DEMO_OWNER_STORAGE_KEY);
        }
        setLoading(false);
        return;
      }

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
