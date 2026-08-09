import api from "./api";

// Fetch, search all Administrator accounts
export const getSuperuserAdmins = async (params = {}) => {
  const response = await api.get("/superuser/admin-management/", { params });
  return response.data;
};

// Promote a standard account to Administrator role
export const promoteToAdmin = async (email) => {
  const response = await api.post("/superuser/admin-management/", { email });
  return response.data;
};

// Demote an Administrator role to Student
export const demoteAdmin = async (id) => {
  const response = await api.post(`/superuser/admin-management/${id}/demote/`);
  return response.data;
};

// Delete an Administrator account
export const deleteAdmin = async (id) => {
  const response = await api.delete(`/superuser/admin-management/${id}/`);
  return response.data;
};

// Fetch real-time system latency, DB status, and simulated metrics
export const getSystemHealth = async () => {
  const response = await api.get("/superuser/system-health/");
  return response.data;
};

// Fetch platform-wide audit log entries
export const getAuditLogs = async () => {
  const response = await api.get("/superuser/audit-logs/");
  return response.data;
};
