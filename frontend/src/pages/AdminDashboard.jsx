import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import {
  getAdminStats,
  getAdminUsers,
  toggleUserActive,
  verifyAdminUser,
  deleteAdminUser,
  getAdminProperties,
  verifyAdminProperty,
  deleteAdminProperty,
  getAdminBookings,
  approveAdminBooking,
  rejectAdminBooking,
  getAdminReviews,
  deleteAdminReview,
  getAdminSettings,
} from "@/services/adminService";
import {
  getSuperuserAdmins,
  promoteToAdmin,
  demoteAdmin,
  deleteAdmin,
  getSystemHealth,
  getAuditLogs,
} from "@/services/superuserService";
import AnalyticsChart from "@/components/admin/AnalyticsChart";
import { StatsSkeleton, TableSkeleton, ChartSkeleton } from "@/components/admin/AdminSkeletons";
import EmptyState from "@/components/owner/EmptyState";
import Toast from "@/components/common/Toast";
import {
  FaUsers,
  FaHome,
  FaCalendarCheck,
  FaComments,
  FaCog,
  FaChartBar,
  FaTrash,
  FaPowerOff,
  FaCheck,
  FaTimes,
  FaLock,
  FaServer,
  FaHistory,
  FaUserShield,
  FaUserMinus,
  FaArrowDown,
  FaTerminal,
  FaRegBookmark,
} from "react-icons/fa";

function AdminDashboard() {
  const { user, isAuthenticated, isAdmin, isSuperuser } = useAuth();
  const navigate = useNavigate();

  // Route security guard: Business admin (isAdmin) OR Platform Superuser (isSuperuser)
  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    } else if (!isAdmin && !isSuperuser && user?.role !== "admin") {
      navigate("/");
    }
  }, [isAuthenticated, isAdmin, isSuperuser, user, navigate]);

  // Tab Manager state
  const [activeTab, setActiveTab] = useState("overview");

  // Loading & Error States
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);

  // Stats Metrics & Settings
  const [stats, setStats] = useState(null);
  const [settings, setSettings] = useState(null);

  // Tab Listing States
  const [usersList, setUsersList] = useState([]);
  const [propertiesList, setPropertiesList] = useState([]);
  const [bookingsList, setBookingsList] = useState([]);
  const [reviewsList, setReviewsList] = useState([]);

  // Superuser-Only States
  const [adminList, setAdminList] = useState([]);
  const [promoteEmail, setPromoteEmail] = useState("");
  const [systemHealth, setSystemHealth] = useState(null);
  const [auditLogs, setAuditLogs] = useState([]);
  const [promoting, setPromoting] = useState(false);

  // Pagination & Filters States
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  const fetchOverview = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const [statsData, settingsData] = await Promise.all([
        getAdminStats(),
        getAdminSettings(),
      ]);
      setStats(statsData);
      setSettings(settingsData);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch administrative statistics.");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getAdminUsers({ page, search, role: roleFilter });
      setUsersList(res.results || []);
      setTotalPages(Math.ceil((res.count || 0) / 5));
    } catch (err) {
      console.error(err);
      showToast("Failed to retrieve user listing.", "error");
    } finally {
      setLoading(false);
    }
  }, [page, search, roleFilter]);

  const fetchProperties = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getAdminProperties({ page, search, property_type: typeFilter });
      setPropertiesList(res.results || []);
      setTotalPages(Math.ceil((res.count || 0) / 5));
    } catch (err) {
      console.error(err);
      showToast("Failed to retrieve listing catalog.", "error");
    } finally {
      setLoading(false);
    }
  }, [page, search, typeFilter]);

  const fetchBookings = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getAdminBookings({ page, search, status: statusFilter });
      setBookingsList(res.results || []);
      setTotalPages(Math.ceil((res.count || 0) / 5));
    } catch (err) {
      console.error(err);
      showToast("Failed to retrieve booking applications.", "error");
    } finally {
      setLoading(false);
    }
  }, [page, search, statusFilter]);

  const fetchReviews = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getAdminReviews({ page, search });
      setReviewsList(res.results || []);
      setTotalPages(Math.ceil((res.count || 0) / 5));
    } catch (err) {
      console.error(err);
      showToast("Failed to retrieve property reviews.", "error");
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  // Superuser Fetches
  const fetchAdmins = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getSuperuserAdmins({ search });
      setAdminList(res || []);
    } catch (err) {
      console.error(err);
      showToast("Failed to retrieve admin listings.", "error");
    } finally {
      setLoading(false);
    }
  }, [search]);

  const fetchSystemHealth = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getSystemHealth();
      setSystemHealth(res);
    } catch (err) {
      console.error(err);
      showToast("Failed to check system health.", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchAuditLogs = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getAuditLogs();
      setAuditLogs(res || []);
    } catch (err) {
      console.error(err);
      showToast("Failed to load audit logs.", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  // Handle Fetch dispatch coordinates
  useEffect(() => {
    setPage(1);
  }, [activeTab, roleFilter, typeFilter, statusFilter]);

  useEffect(() => {
    if (activeTab === "overview") fetchOverview();
    if (activeTab === "users") fetchUsers();
    if (activeTab === "properties") fetchProperties();
    if (activeTab === "bookings") fetchBookings();
    if (activeTab === "reviews") fetchReviews();
    if (activeTab === "settings") fetchOverview();

    // Superuser routes checks
    if (isSuperuser) {
      if (activeTab === "admin-management") fetchAdmins();
      if (activeTab === "system-health") fetchSystemHealth();
      if (activeTab === "audit-logs") fetchAuditLogs();
    } else {
      // Security guard: If normal admin tries to trigger superuser tabs manually, reset them
      if (["admin-management", "system-health", "audit-logs"].includes(activeTab)) {
        setActiveTab("overview");
      }
    }
  }, [activeTab, page, search, roleFilter, typeFilter, statusFilter, isSuperuser, fetchOverview, fetchUsers, fetchProperties, fetchBookings, fetchReviews, fetchAdmins, fetchSystemHealth, fetchAuditLogs]);

  // Operations triggers
  const handleToggleUser = async (id) => {
    try {
      const data = await toggleUserActive(id);
      setUsersList((prev) =>
        prev.map((u) => (u.id === id ? { ...u, is_active: data.is_active } : u))
      );
      showToast(data.message, "success");
    } catch (err) {
      console.error(err);
      showToast("Failed to toggle user status.", "error");
    }
  };

  const handleVerifyUser = async (id, statusValue) => {
    try {
      const data = await verifyAdminUser(id, statusValue);
      setUsersList((prev) =>
        prev.map((u) =>
          u.id === id
            ? { ...u, verification_status: data.verification_status, is_id_verified: data.is_id_verified }
            : u
        )
      );
      showToast(data.message, "success");
    } catch (err) {
      console.error(err);
      showToast("Failed to update user verification.", "error");
    }
  };

  const handleVerifyProperty = async (id, statusValue) => {
    try {
      const data = await verifyAdminProperty(id, statusValue);
      setPropertiesList((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, verification_status: data.verification_status } : p
        )
      );
      showToast(data.message, "success");
    } catch (err) {
      console.error(err);
      showToast("Failed to update property verification.", "error");
    }
  };

  const handleDeleteUser = async (id) => {
    if (!confirm("Are you sure you want to permanently delete this user? This action is irreversible.")) return;
    try {
      await deleteAdminUser(id);
      setUsersList((prev) => prev.filter((u) => u.id !== id));
      showToast("User deleted successfully.", "success");
    } catch (err) {
      console.error(err);
      showToast("Failed to delete user.", "error");
    }
  };

  const handleDeleteProperty = async (id) => {
    if (!confirm("Remove this listing from the portal?")) return;
    try {
      await deleteAdminProperty(id);
      setPropertiesList((prev) => prev.filter((p) => p.id !== id));
      showToast("Accommodation listing removed.", "success");
    } catch (err) {
      console.error(err);
      showToast("Failed to delete listing.", "error");
    }
  };

  const handleApproveBooking = async (id) => {
    try {
      const data = await approveAdminBooking(id);
      setBookingsList((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: data.status } : b))
      );
      showToast(data.message, "success");
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.error || "Approval failed.", "error");
    }
  };

  const handleRejectBooking = async (id) => {
    try {
      const data = await rejectAdminBooking(id);
      setBookingsList((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: data.status } : b))
      );
      showToast(data.message, "success");
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.error || "Rejection failed.", "error");
    }
  };

  const handleDeleteReview = async (id) => {
    if (!confirm("Delete this review content?")) return;
    try {
      await deleteAdminReview(id);
      setReviewsList((prev) => prev.filter((r) => r.id !== id));
      showToast("Review deleted.", "success");
    } catch (err) {
      console.error(err);
      showToast("Failed to delete review.", "error");
    }
  };

  // Superuser-Only triggers
  const handlePromoteAdmin = async (e) => {
    e.preventDefault();
    if (!promoteEmail.trim()) return;
    try {
      setPromoting(true);
      const data = await promoteToAdmin(promoteEmail.trim());
      showToast(data.message, "success");
      setPromoteEmail("");
      fetchAdmins();
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.error || "Failed to promote user.", "error");
    } finally {
      setPromoting(false);
    }
  };

  const handleDemoteAdmin = async (id) => {
    if (!confirm("Demote this administrator role back to Student?")) return;
    try {
      const data = await demoteAdmin(id);
      showToast(data.message, "success");
      fetchAdmins();
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.error || "Failed to demote Admin.", "error");
    }
  };

  const handleDeleteAdmin = async (id) => {
    if (!confirm("Permanently delete this administrator account?")) return;
    try {
      const data = await deleteAdmin(id);
      showToast(data.message, "success");
      fetchAdmins();
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.error || "Failed to delete Admin.", "error");
    }
  };

  // Compile Navigation Menu Items list
  const baseItems = [
    { id: "overview", label: "Overview", icon: <FaChartBar /> },
    { id: "users", label: "Users", icon: <FaUsers /> },
    { id: "properties", label: "Listings", icon: <FaHome /> },
    { id: "bookings", label: "Bookings", icon: <FaCalendarCheck /> },
    { id: "reviews", label: "Reviews", icon: <FaComments /> },
  ];

  const superuserItems = [
    { id: "admin-management", label: "Admins", icon: <FaUserShield /> },
    { id: "system-health", label: "System Health", icon: <FaServer /> },
    { id: "audit-logs", label: "Audit Logs", icon: <FaHistory /> },
  ];

  const menuItems = [
    ...baseItems,
    ...(isSuperuser ? superuserItems : []),
    { id: "settings", label: "Settings", icon: <FaCog /> },
  ];

  const metrics = stats?.metrics || {};

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50/50">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-white border-r border-gray-200 p-6 flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center gap-2.5 px-2">
            <div className={`h-9 w-9 rounded-xl flex items-center justify-center text-white shadow-xs ${
              isSuperuser ? "bg-amber-600" : "bg-indigo-600"
            }`}>
              <FaLock className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-extrabold text-sm text-gray-905 leading-none">
                {isSuperuser ? "Superuser Portal" : "Admin Workspace"}
              </h2>
              <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block mt-1">
                {isSuperuser ? "Root Controls" : "Platform Controls"}
              </span>
            </div>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSearch("");
                }}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-xs font-extrabold transition-all cursor-pointer ${
                  activeTab === item.id
                    ? isSuperuser && superuserItems.some((s) => s.id === item.id)
                      ? "bg-amber-50 text-amber-700 border border-amber-100/50"
                      : "bg-indigo-50 text-indigo-700 border border-indigo-100/50"
                    : "text-gray-455 hover:bg-slate-50 hover:text-gray-900"
                }`}
              >
                <span className="text-base">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-150 px-2 space-y-1">
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Signed In As</p>
          <p className="text-xs font-bold text-gray-900 truncate">{user?.email}</p>
        </div>
      </aside>

      {/* Main Workspace content */}
      <main className="flex-1 p-6 md:p-10 space-y-8 overflow-x-hidden">
        {/* Tab content rendering */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="border-b border-gray-150 pb-6">
              <h1 className="text-3xl font-extrabold text-gray-905 tracking-tight">System Status Overview</h1>
              <p className="text-sm text-gray-500 font-semibold mt-1">
                Real-time operational metadata and user signup analytics.
              </p>
            </div>

            {loading && !stats ? (
              <>
                <StatsSkeleton />
                <ChartSkeleton />
              </>
            ) : error ? (
              <div className="bg-red-50 border border-red-200 rounded-3xl p-6 text-center text-red-750 font-semibold">
                {error}
              </div>
            ) : (
              <>
                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in duration-200">
                  <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-xs hover:shadow-sm transition-all flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">Total Members</span>
                      <p className="text-2xl font-black text-gray-900 mt-1">{metrics.total_users}</p>
                    </div>
                    <div className="p-3 bg-indigo-50 text-indigo-650 rounded-2xl"><FaUsers className="h-6 w-6" /></div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-xs hover:shadow-sm transition-all flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">Properties Listed</span>
                      <p className="text-2xl font-black text-gray-900 mt-1">{metrics.total_properties}</p>
                    </div>
                    <div className="p-3 bg-pink-50 text-pink-650 rounded-2xl"><FaHome className="h-6 w-6" /></div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-xs hover:shadow-sm transition-all flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">Bookings Placed</span>
                      <p className="text-2xl font-black text-gray-900 mt-1">{metrics.total_bookings}</p>
                    </div>
                    <div className="p-3 bg-emerald-50 text-emerald-650 rounded-2xl"><FaCalendarCheck className="h-6 w-6" /></div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-xs hover:shadow-sm transition-all flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">Saved Wishlist</span>
                      <p className="text-2xl font-black text-gray-900 mt-1">{metrics.total_wishlist}</p>
                    </div>
                    <div className="p-3 bg-amber-50 text-amber-650 rounded-2xl"><FaRegBookmark className="h-6 w-6" /></div>
                  </div>
                </div>

                {/* Growth Trends Charts */}
                <AnalyticsChart data={stats?.analytics || []} />
              </>
            )}
          </div>
        )}

        {/* Users management tab */}
        {activeTab === "users" && (
          <div className="space-y-6">
            <div className="border-b border-gray-150 pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-gray-905 tracking-tight">User Management</h1>
                <p className="text-xs text-gray-500 font-semibold mt-1">Manage system logins, roles, and status locks.</p>
              </div>
              <div className="flex gap-2.5 max-w-md w-full sm:w-auto">
                <input
                  type="text"
                  placeholder="Search user profile..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs text-gray-900 focus:border-indigo-500 focus:outline-none w-full"
                />
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs text-gray-900 focus:outline-none"
                >
                  <option value="ALL">All Roles</option>
                  <option value="student">Student</option>
                  <option value="owner">Owner</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>

            {loading ? (
              <TableSkeleton />
            ) : usersList.length === 0 ? (
              <EmptyState title="No matching users found" description="Adjust search parameters or filters." />
            ) : (
              <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-xs animate-in fade-in duration-200">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-gray-50/75 border-b border-gray-200 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                        <th className="p-4.5 pl-6">Profile details</th>
                        <th className="p-4.5">Account Role</th>
                        <th className="p-4.5">Created Date</th>
                        <th className="p-4.5">Status Check</th>
                        <th className="p-4.5 pr-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-150 text-gray-700 font-medium">
                      {usersList.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-4.5 pl-6">
                            <div className="space-y-0.5">
                              <p className="font-extrabold text-sm text-gray-900">
                                {item.first_name || item.last_name ? `${item.first_name} ${item.last_name}` : "User"}
                              </p>
                              <p className="text-gray-400 text-xs font-semibold">{item.email}</p>
                              {item.phone && <p className="text-[10px] text-gray-400 font-bold">{item.phone}</p>}
                            </div>
                          </td>
                          <td className="p-4.5">
                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wide border ${
                              item.role === "admin"
                                ? "bg-red-50 text-red-700 border-red-100"
                                : item.role === "owner"
                                ? "bg-purple-50 text-purple-700 border-purple-100"
                                : "bg-indigo-50 text-indigo-700 border-indigo-100"
                            }`}>
                              {item.role}
                            </span>
                          </td>
                          <td className="p-4.5 text-gray-450 font-bold">
                            {new Date(item.date_joined).toLocaleDateString("en-IN", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          </td>
                          <td className="p-4.5 space-x-1">
                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase border ${
                              item.is_active
                                ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                                : "bg-rose-50 text-rose-700 border-rose-100"
                            }`}>
                              {item.is_active ? "Active" : "Disabled"}
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase border ${
                              item.verification_status === "VERIFIED"
                                ? "bg-indigo-50 text-indigo-700 border-indigo-100"
                                : item.verification_status === "PENDING"
                                ? "bg-amber-50 text-amber-700 border-amber-100"
                                : "bg-gray-50 text-gray-500 border-gray-200"
                            }`}>
                              {item.verification_status || "UNVERIFIED"}
                            </span>
                          </td>
                          <td className="p-4.5 pr-6 text-right space-x-1">
                            {item.verification_status !== "VERIFIED" && (
                              <button
                                onClick={() => handleVerifyUser(item.id, "VERIFIED")}
                                className="text-emerald-600 hover:text-emerald-800 p-2 rounded-lg hover:bg-emerald-50 transition-all cursor-pointer"
                                title="Verify User ID"
                              >
                                <FaCheck className="h-3.5 w-3.5" />
                              </button>
                            )}
                            {item.verification_status === "PENDING" && (
                              <button
                                onClick={() => handleVerifyUser(item.id, "REJECTED")}
                                className="text-amber-600 hover:text-amber-800 p-2 rounded-lg hover:bg-amber-50 transition-all cursor-pointer"
                                title="Reject Verification"
                              >
                                <FaTimes className="h-3.5 w-3.5" />
                              </button>
                            )}
                            <button
                              onClick={() => handleToggleUser(item.id)}
                              className="text-gray-500 hover:text-indigo-650 p-2 rounded-lg hover:bg-indigo-50 transition-all cursor-pointer"
                              title="Toggle User Lock"
                            >
                              <FaPowerOff className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteUser(item.id)}
                              className="text-gray-500 hover:text-rose-650 p-2 rounded-lg hover:bg-rose-50 transition-all cursor-pointer"
                              title="Delete Account"
                            >
                              <FaTrash className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between border-t border-gray-150 px-6 py-4 bg-gray-50/50">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      &larr; Previous Page
                    </button>
                    <span className="text-[10px] font-black text-gray-400 uppercase">Page {page} of {totalPages}</span>
                    <button
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                      className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      Next Page &rarr;
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Listings management tab */}
        {activeTab === "properties" && (
          <div className="space-y-6">
            <div className="border-b border-gray-150 pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-gray-905 tracking-tight">Accommodation Listings</h1>
                <p className="text-xs text-gray-500 font-semibold mt-1">Audit, edit constraints, or delete listings.</p>
              </div>
              <div className="flex gap-2.5 max-w-md w-full sm:w-auto">
                <input
                  type="text"
                  placeholder="Search listings..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs text-gray-900 focus:border-indigo-500 focus:outline-none w-full"
                />
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs text-gray-900 focus:outline-none"
                >
                  <option value="ALL">All Types</option>
                  <option value="HOSTEL">Hostel</option>
                  <option value="PG">PG</option>
                  <option value="APARTMENT">Apartment</option>
                </select>
              </div>
            </div>

            {loading ? (
              <TableSkeleton />
            ) : propertiesList.length === 0 ? (
              <EmptyState title="No listings found" description="Adjust search query filters." />
            ) : (
              <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-xs animate-in fade-in duration-200">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-gray-50/75 border-b border-gray-200 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                        <th className="p-4.5 pl-6">Accommodation</th>
                        <th className="p-4.5">Host Details</th>
                        <th className="p-4.5">Rent / Month</th>
                        <th className="p-4.5">Status Check</th>
                        <th className="p-4.5 pr-6 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-150 text-gray-700 font-medium">
                      {propertiesList.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-4.5 pl-6">
                            <div className="flex items-center gap-3">
                              <div className="h-12 w-12 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0 border border-gray-150">
                                {item.image ? (
                                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                ) : (
                                  <span className="text-[8px] text-gray-400 flex items-center justify-center h-full">No image</span>
                                )}
                              </div>
                              <div className="space-y-0.5">
                                <p className="font-extrabold text-sm text-gray-900 line-clamp-1">{item.title}</p>
                                <p className="text-gray-455 text-xs font-semibold">{item.city}</p>
                                <span className="inline-block bg-indigo-50 text-indigo-700 text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded border border-indigo-100">
                                  {item.property_type}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="p-4.5">
                            <div className="space-y-0.5">
                              <p className="font-extrabold text-gray-900">{item.owner_name}</p>
                              <p className="text-gray-400 text-[10px] font-semibold">{item.owner_email}</p>
                            </div>
                          </td>
                          <td className="p-4.5">
                            <p className="font-extrabold text-indigo-650 text-sm">₹{parseFloat(item.rent).toLocaleString()}</p>
                            <p className="text-gray-455 text-[10px] font-bold mt-0.5">Rooms: {item.available_rooms}</p>
                          </td>
                          <td className="p-4.5 space-x-1">
                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase border ${
                              item.is_available && item.available_rooms > 0
                                ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                                : "bg-rose-50 text-rose-700 border-rose-100"
                            }`}>
                              {item.is_available && item.available_rooms > 0 ? "Available" : "Filled"}
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase border ${
                              item.verification_status === "VERIFIED"
                                ? "bg-indigo-50 text-indigo-700 border-indigo-100"
                                : item.verification_status === "REJECTED"
                                ? "bg-rose-50 text-rose-700 border-rose-100"
                                : "bg-amber-50 text-amber-700 border-amber-100"
                            }`}>
                              {item.verification_status || "PENDING"}
                            </span>
                          </td>
                          <td className="p-4.5 pr-6 text-right space-x-1">
                            {item.verification_status !== "VERIFIED" && (
                              <button
                                onClick={() => handleVerifyProperty(item.id, "VERIFIED")}
                                className="text-emerald-600 hover:text-emerald-800 p-2 rounded-lg hover:bg-emerald-50 transition-all cursor-pointer"
                                title="Verify Property"
                              >
                                <FaCheck className="h-3.5 w-3.5" />
                              </button>
                            )}
                            {item.verification_status !== "REJECTED" && (
                              <button
                                onClick={() => handleVerifyProperty(item.id, "REJECTED")}
                                className="text-amber-600 hover:text-amber-800 p-2 rounded-lg hover:bg-amber-50 transition-all cursor-pointer"
                                title="Reject Property"
                              >
                                <FaTimes className="h-3.5 w-3.5" />
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteProperty(item.id)}
                              className="text-gray-500 hover:text-rose-650 p-2 rounded-lg hover:bg-rose-50 transition-all cursor-pointer"
                              title="Delete Listing"
                            >
                              <FaTrash className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {totalPages > 1 && (
                  <div className="flex items-center justify-between border-t border-gray-150 px-6 py-4 bg-gray-50/50">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      &larr; Previous Page
                    </button>
                    <span className="text-[10px] font-black text-gray-400 uppercase">Page {page} of {totalPages}</span>
                    <button
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                      className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      Next Page &rarr;
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Bookings audit tab */}
        {activeTab === "bookings" && (
          <div className="space-y-6">
            <div className="border-b border-gray-150 pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-gray-905 tracking-tight">Booking Controls</h1>
                <p className="text-xs text-gray-500 font-semibold mt-1">Audit guest lists and override approval pipelines.</p>
              </div>
              <div className="flex gap-2.5 max-w-md w-full sm:w-auto">
                <input
                  type="text"
                  placeholder="Search user or property..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs text-gray-900 focus:border-indigo-500 focus:outline-none w-full"
                />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs text-gray-900 focus:outline-none"
                >
                  <option value="ALL">All Status</option>
                  <option value="PENDING">Pending</option>
                  <option value="APPROVED">Approved</option>
                  <option value="REJECTED">Rejected</option>
                </select>
              </div>
            </div>

            {loading ? (
              <TableSkeleton />
            ) : bookingsList.length === 0 ? (
              <EmptyState title="No bookings found" description="Adjust filters or search keywords." />
            ) : (
              <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-xs animate-in fade-in duration-200">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-gray-50/75 border-b border-gray-200 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                        <th className="p-4.5 pl-6">Property / Student</th>
                        <th className="p-4.5">Host Name</th>
                        <th className="p-4.5">Application Date</th>
                        <th className="p-4.5">Status Check</th>
                        <th className="p-4.5 pr-6 text-right">Actions Override</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-150 text-gray-700 font-medium">
                      {bookingsList.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-4.5 pl-6">
                            <div className="space-y-0.5">
                              <p className="font-extrabold text-sm text-gray-900 line-clamp-1">{item.property_title}</p>
                              <p className="text-gray-455 text-xs font-semibold">{item.student_email}</p>
                            </div>
                          </td>
                          <td className="p-4.5 text-gray-905 font-bold">{item.owner_name}</td>
                          <td className="p-4.5 text-gray-455 font-bold">
                            {new Date(item.created_at).toLocaleDateString("en-IN", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          </td>
                          <td className="p-4.5">
                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase border ${
                              item.status === "APPROVED"
                                ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                                : item.status === "REJECTED"
                                ? "bg-rose-50 text-rose-700 border-rose-100"
                                : "bg-amber-50 text-amber-700 border-amber-100"
                            }`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="p-4.5 pr-6 text-right">
                            {item.status === "PENDING" ? (
                              <div className="flex justify-end gap-1.5">
                                <button
                                  onClick={() => handleApproveBooking(item.id)}
                                  className="text-emerald-600 hover:text-emerald-800 p-2 rounded-lg hover:bg-emerald-50 transition-all cursor-pointer border border-emerald-100"
                                  title="Approve Booking"
                                >
                                  <FaCheck className="h-3 w-3" />
                                </button>
                                <button
                                  onClick={() => handleRejectBooking(item.id)}
                                  className="text-rose-600 hover:text-rose-800 p-2 rounded-lg hover:bg-rose-50 transition-all cursor-pointer border border-rose-100"
                                  title="Reject Booking"
                                >
                                  <FaTimes className="h-3 w-3" />
                                </button>
                              </div>
                            ) : (
                              <span className="text-[10px] text-gray-400 font-bold">Resolved</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {totalPages > 1 && (
                  <div className="flex items-center justify-between border-t border-gray-150 px-6 py-4 bg-gray-50/50">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      &larr; Previous Page
                    </button>
                    <span className="text-[10px] font-black text-gray-400 uppercase">Page {page} of {totalPages}</span>
                    <button
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                      className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      Next Page &rarr;
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Reviews auditing tab */}
        {activeTab === "reviews" && (
          <div className="space-y-6">
            <div className="border-b border-gray-150 pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-gray-905 tracking-tight">Review Moderation</h1>
                <p className="text-xs text-gray-500 font-semibold mt-1">Delete abusive posts or audit rating reviews.</p>
              </div>
              <input
                type="text"
                placeholder="Search reviews..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs text-gray-900 focus:border-indigo-500 focus:outline-none max-w-xs w-full"
              />
            </div>

            {loading ? (
              <TableSkeleton />
            ) : reviewsList.length === 0 ? (
              <EmptyState title="No reviews found" description="Adjust search query terms." />
            ) : (
              <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-xs animate-in fade-in duration-200">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-gray-50/75 border-b border-gray-200 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                        <th className="p-4.5 pl-6">Review Content</th>
                        <th className="p-4.5">Listing Profile</th>
                        <th className="p-4.5">Rating Rating</th>
                        <th className="p-4.5">Created Date</th>
                        <th className="p-4.5 pr-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-150 text-gray-700 font-medium">
                      {reviewsList.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-4.5 pl-6">
                            <div className="space-y-1 max-w-sm">
                              <p className="font-extrabold text-sm text-gray-900 line-clamp-2 leading-relaxed">"{item.comment}"</p>
                              <p className="text-gray-455 text-[10px] font-bold">Author: {item.user_email}</p>
                            </div>
                          </td>
                          <td className="p-4.5 font-bold text-gray-905">{item.property_title}</td>
                          <td className="p-4.5 text-amber-500 font-black text-sm">{item.rating} / 5</td>
                          <td className="p-4.5 text-gray-455 font-bold">
                            {new Date(item.created_at).toLocaleDateString("en-IN", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          </td>
                          <td className="p-4.5 pr-6 text-right">
                            <button
                              onClick={() => handleDeleteReview(item.id)}
                              className="text-gray-500 hover:text-rose-650 p-2 rounded-lg hover:bg-rose-50 transition-all cursor-pointer"
                              title="Delete Review"
                            >
                              <FaTrash className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {totalPages > 1 && (
                  <div className="flex items-center justify-between border-t border-gray-150 px-6 py-4 bg-gray-50/50">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      &larr; Previous Page
                    </button>
                    <span className="text-[10px] font-black text-gray-400 uppercase">Page {page} of {totalPages}</span>
                    <button
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                      className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      Next Page &rarr;
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Superuser Admin management tab */}
        {activeTab === "admin-management" && isSuperuser && (
          <div className="space-y-6">
            <div className="border-b border-gray-150 pb-6">
              <h1 className="text-3xl font-extrabold text-gray-905 tracking-tight">Admin Accounts</h1>
              <p className="text-xs text-gray-500 font-semibold mt-1">Promote new administrators, demote existing roles, or delete users.</p>
            </div>

            {/* Promote Form */}
            <form onSubmit={handlePromoteAdmin} className="bg-white border border-gray-200 rounded-3xl p-5 shadow-xs flex flex-col sm:flex-row items-center gap-4 max-w-xl">
              <div className="flex-1 w-full">
                <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block mb-1.5">User Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="Enter email to promote to admin..."
                  value={promoteEmail}
                  onChange={(e) => setPromoteEmail(e.target.value)}
                  className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs text-gray-905 focus:outline-none w-full"
                />
              </div>
              <button
                type="submit"
                disabled={promoting}
                className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white rounded-xl px-5 py-2.5 text-xs font-black cursor-pointer shadow-xs select-none disabled:opacity-50 transition-colors self-end"
              >
                {promoting ? "Promoting..." : "Add Admin"}
              </button>
            </form>

            {loading ? (
              <TableSkeleton />
            ) : adminList.length === 0 ? (
              <EmptyState title="No admin users found" description="Users matching the admin role display here." />
            ) : (
              <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-xs animate-in fade-in duration-200">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-gray-50/75 border-b border-gray-200 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                      <th className="p-4.5 pl-6">Admin Profile</th>
                      <th className="p-4.5">Account Status</th>
                      <th className="p-4.5">Promoted Date</th>
                      <th className="p-4.5 pr-6 text-right font-black">Role Controls</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-150 text-gray-700">
                    {adminList.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="p-4.5 pl-6 font-bold text-gray-900">
                          <p className="text-sm">{item.first_name || item.last_name ? `${item.first_name} ${item.last_name}` : "Admin User"}</p>
                          <p className="text-gray-400 text-xs font-semibold mt-0.5">{item.email}</p>
                        </td>
                        <td className="p-4.5">
                          <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black border uppercase ${
                            item.is_active ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-rose-50 text-rose-700 border-rose-100"
                          }`}>
                            {item.is_active ? "Active" : "Locked"}
                          </span>
                        </td>
                        <td className="p-4.5 font-bold text-gray-455">
                          {new Date(item.date_joined).toLocaleDateString("en-IN", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </td>
                        <td className="p-4.5 pr-6 text-right space-x-2">
                          <button
                            onClick={() => handleDemoteAdmin(item.id)}
                            className="text-gray-500 hover:text-amber-700 p-2 rounded-lg hover:bg-amber-50 transition-all cursor-pointer border border-amber-100"
                            title="Demote to Student"
                          >
                            <FaArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteAdmin(item.id)}
                            className="text-gray-500 hover:text-rose-700 p-2 rounded-lg hover:bg-rose-50 transition-all cursor-pointer border border-rose-100"
                            title="Delete Admin Account"
                          >
                            <FaTrash className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Superuser System health diagnostics tab */}
        {activeTab === "system-health" && isSuperuser && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="border-b border-gray-150 pb-6">
              <h1 className="text-3xl font-extrabold text-gray-905 tracking-tight">System Health Diagnostics</h1>
              <p className="text-sm text-gray-500 font-semibold mt-1">Real-time status indicators and database latency logs.</p>
            </div>

            {loading && !systemHealth ? (
              <StatsSkeleton />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Latency Widget */}
                <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs flex flex-col justify-between h-44">
                  <div>
                    <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider">Database Connection</span>
                    <h4 className="text-lg font-black text-gray-900 mt-1 flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                      <span>{systemHealth?.db_health === "healthy" ? "Active (Healthy)" : "Degraded"}</span>
                    </h4>
                  </div>
                  <div className="border-t border-gray-100 pt-3">
                    <p className="text-xs text-gray-450 font-bold">Query Latency: <span className="font-black text-indigo-650">{systemHealth?.db_latency_ms} ms</span></p>
                  </div>
                </div>

                {/* CPU usage simulated widget */}
                <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs flex flex-col justify-between h-44">
                  <div>
                    <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider">CPU Utilisation</span>
                    <h4 className="text-2xl font-black text-gray-900 mt-1">{systemHealth?.server_stats?.cpu_percent}%</h4>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-indigo-600 h-full rounded-full transition-all duration-500" style={{ width: `${systemHealth?.server_stats?.cpu_percent}%` }}></div>
                  </div>
                </div>

                {/* Memory usage simulated widget */}
                <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs flex flex-col justify-between h-44">
                  <div>
                    <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider">Memory Allocation</span>
                    <h4 className="text-2xl font-black text-gray-900 mt-1">{systemHealth?.server_stats?.memory_percent}%</h4>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-amber-500 h-full rounded-full transition-all duration-500" style={{ width: `${systemHealth?.server_stats?.memory_percent}%` }}></div>
                  </div>
                </div>

                {/* Meta details */}
                <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs md:col-span-3 space-y-4 text-xs font-semibold">
                  <h4 className="font-extrabold text-sm text-gray-950 border-b border-gray-150 pb-3">Runtime Environment</h4>
                  <div className="grid grid-cols-2 gap-y-3">
                    <div className="text-gray-450">Python Version</div>
                    <div className="font-bold text-gray-900">{systemHealth?.python_version}</div>
                    <div className="text-gray-450">Hosting Environment</div>
                    <div className="font-bold text-gray-900">{systemHealth?.render_status?.environment}</div>
                    <div className="text-gray-450">Free Storage Space</div>
                    <div className="font-bold text-gray-900">{systemHealth?.server_stats?.disk_free_gb} GB free ({100 - systemHealth?.server_stats?.disk_percent}% free)</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Superuser Audit logs feed tab */}
        {activeTab === "audit-logs" && isSuperuser && (
          <div className="space-y-6">
            <div className="border-b border-gray-150 pb-6 flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-extrabold text-gray-950 tracking-tight">Platform Audit Logs</h1>
                <p className="text-xs text-gray-500 font-semibold mt-1">Chronological history of database actions.</p>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-indigo-650 bg-indigo-50 border border-indigo-100 rounded-xl px-3 py-1.5 font-bold">
                <FaTerminal className="h-3 w-3" />
                <span>Django LogEntry Stream</span>
              </div>
            </div>

            {loading ? (
              <TableSkeleton />
            ) : auditLogs.length === 0 ? (
              <EmptyState title="No system activities logged" description="Audits records will populate here." />
            ) : (
              <div className="bg-gray-950 border border-gray-800 rounded-3xl p-6 shadow-md max-h-[600px] overflow-y-auto font-mono text-[11px] text-gray-300 space-y-4">
                <div className="border-b border-gray-800 pb-3 flex justify-between font-bold text-gray-400 tracking-wider">
                  <span>TIMESTAMP</span>
                  <span>ACTOR (EMAIL)</span>
                  <span>OPERATION TARGET</span>
                  <span>FLAG</span>
                </div>
                <div className="space-y-3.5">
                  {auditLogs.map((log) => (
                    <div key={log.id} className="border-b border-gray-900 pb-3 flex flex-col md:flex-row md:items-center justify-between gap-2.5 hover:text-white transition-colors">
                      <span className="text-amber-500 w-44 flex-shrink-0">
                        {new Date(log.action_time).toLocaleString("en-IN", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                          second: "2-digit",
                        })}
                      </span>
                      <span className="text-indigo-400 w-52 truncate">{log.user_email}</span>
                      <span className="flex-1 truncate">{log.object_repr}</span>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-black tracking-wider uppercase flex-shrink-0 text-center ${
                        log.action_flag === "Add"
                          ? "bg-emerald-950/75 text-emerald-450 border border-emerald-900/50"
                          : log.action_flag === "Change"
                          ? "bg-amber-950/75 text-amber-450 border border-amber-900/50"
                          : "bg-rose-950/75 text-rose-450 border border-rose-900/50"
                      }`}>
                        {log.action_flag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Settings tab */}
        {activeTab === "settings" && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="border-b border-gray-150 pb-6">
              <h1 className="text-3xl font-extrabold text-gray-905 tracking-tight">Platform Settings</h1>
              <p className="text-sm text-gray-500 font-semibold mt-1">Platform metadata, specs, and database metrics summaries.</p>
            </div>

            {loading && !settings ? (
              <StatsSkeleton />
            ) : (
              <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs max-w-2xl space-y-6">
                <h4 className="font-extrabold text-sm text-gray-900 border-b border-gray-150 pb-3">Platform Information</h4>

                <div className="grid grid-cols-2 gap-y-4 text-xs">
                  <div className="text-gray-450 font-bold uppercase tracking-wider">Application Name</div>
                  <div className="font-bold text-gray-900">{settings?.platform_name || "StudentStay"}</div>

                  <div className="text-gray-450 font-bold uppercase tracking-wider">Product Version</div>
                  <div className="font-bold text-gray-900">{settings?.version || "1.2.0-stable"}</div>

                  <div className="text-gray-450 font-bold uppercase tracking-wider">Active Environment</div>
                  <div className="font-bold text-gray-900">
                    <span className="bg-indigo-50 border border-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-black text-[9px] uppercase tracking-wider">
                      {settings?.environment || "development"}
                    </span>
                  </div>

                  <div className="text-gray-450 font-bold uppercase tracking-wider">Total User Accounts</div>
                  <div className="font-bold text-indigo-650">{settings?.db_stats?.total_users} records</div>

                  <div className="text-gray-450 font-bold uppercase tracking-wider">Properties Profiles</div>
                  <div className="font-bold text-indigo-650">{settings?.db_stats?.total_properties} records</div>

                  <div className="text-gray-450 font-bold uppercase tracking-wider">Booking Applications</div>
                  <div className="font-bold text-indigo-650">{settings?.db_stats?.total_bookings} records</div>

                  <div className="text-gray-450 font-bold uppercase tracking-wider">Review Logs</div>
                  <div className="font-bold text-indigo-650">{settings?.db_stats?.total_reviews} records</div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Floating notification Toast */}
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

export default AdminDashboard;