import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Properties from "../pages/Properties/Properties";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Wishlist from "../pages/Wishlist/Wishlist";
import Profile from "../pages/Profile/Profile";
import PropertyDetails from "../pages/PropertyDetails/PropertyDetails";

import StudentDashboard from "../pages/StudentDashboard";
import OwnerDashboard from "../pages/OwnerDashboard";
import AdminDashboard from "../pages/AdminDashboard";
import AddProperty from "../pages/AddProperty/AddProperty";

import ProtectedRoute from "../components/auth/ProtectedRoute";
import MyProperties from "@/pages/MyProperties/MyProperties";
import BookingRequests from "@/pages/Owner/BookingRequests/BookingRequests";
import EditProperty from "@/pages/EditProperty/EditProperty";

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/properties" element={<Properties />} />
      <Route path="/properties/:id" element={<PropertyDetails />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/wishlist" element={<Wishlist />} />

      {/* Protected Routes */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-property"
        element={
          <ProtectedRoute>
            <AddProperty />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/owner/dashboard"
        element={
          <ProtectedRoute>
            <OwnerDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
<Route
        path="/owner/my-properties"
        element={
          <ProtectedRoute>
            <MyProperties />
          </ProtectedRoute>
        }
      />
      <Route
        path="/owner/bookings"
        element={
          <ProtectedRoute>
            <BookingRequests />
          </ProtectedRoute>
        }
      />
      <Route
        path="/owner/properties/:id/edit"
        element={
          <ProtectedRoute>
            <EditProperty />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;