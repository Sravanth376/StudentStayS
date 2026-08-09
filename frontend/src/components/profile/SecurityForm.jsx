import { useState } from "react";
import { changePassword } from "@/services/profileService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import Toast from "@/components/common/Toast";

function SecurityForm() {
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [formErrors, setFormErrors] = useState({});

  const [form, setForm] = useState({
    current_password: "",
    new_password: "",
    confirm_password: ""
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  const toggleVisibility = (field) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const errors = {};
    if (!form.current_password) errors.current_password = "Current password is required";
    
    const pwd = form.new_password;
    if (!pwd) {
      errors.new_password = "New password is required";
    } else {
      if (pwd.length < 8) {
        errors.new_password = "Password must be at least 8 characters long";
      } else if (!/[A-Z]/.test(pwd)) {
        errors.new_password = "Must contain at least one uppercase letter";
      } else if (!/[a-z]/.test(pwd)) {
        errors.new_password = "Must contain at least one lowercase letter";
      } else if (!/[0-9]/.test(pwd) && !/[^A-Za-z0-9]/.test(pwd)) {
        errors.new_password = "Must contain at least one number or special character";
      }
    }

    if (form.new_password !== form.confirm_password) {
      errors.confirm_password = "Passwords do not match";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setSaving(true);
      await changePassword({
        current_password: form.current_password,
        new_password: form.new_password,
        confirm_password: form.confirm_password
      });
      setForm({ current_password: "", new_password: "", confirm_password: "" });
      setFormErrors({});
      showToast("Password updated successfully.", "success");
    } catch (err) {
      console.error(err);
      const apiErrors = err.response?.data || {};
      if (apiErrors.non_field_errors) {
        setFormErrors({ current_password: apiErrors.non_field_errors[0] });
        showToast(apiErrors.non_field_errors[0], "error");
      } else {
        setFormErrors(apiErrors);
        showToast("Password update rejected by server.", "error");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="rounded-3xl border border-gray-200 shadow-sm bg-white overflow-hidden">
      <CardHeader className="p-6 border-b border-gray-100">
        <CardTitle className="text-sm font-black text-gray-900 tracking-tight uppercase flex items-center gap-2">
          <FaLock className="text-indigo-650 h-4.5 w-4.5" />
          Update Security Password
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="max-w-md space-y-5">
          
          {/* Current Password */}
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-gray-450">Current Password</Label>
            <div className="relative">
              <Input
                name="current_password"
                type={showPasswords.current ? "text" : "password"}
                value={form.current_password}
                onChange={handleChange}
                disabled={saving}
                className="rounded-xl border border-gray-300 pr-10 text-xs focus:outline-none"
              />
              <button
                type="button"
                onClick={() => toggleVisibility("current")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-650 cursor-pointer"
              >
                {showPasswords.current ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
              </button>
            </div>
            {formErrors.current_password && (
              <p className="text-[10px] text-rose-500 font-bold">{formErrors.current_password}</p>
            )}
          </div>

          {/* New Password */}
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-gray-450">New Password</Label>
            <div className="relative">
              <Input
                name="new_password"
                type={showPasswords.new ? "text" : "password"}
                value={form.new_password}
                onChange={handleChange}
                disabled={saving}
                className="rounded-xl border border-gray-300 pr-10 text-xs focus:outline-none"
              />
              <button
                type="button"
                onClick={() => toggleVisibility("new")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-650 cursor-pointer"
              >
                {showPasswords.new ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
              </button>
            </div>
            {formErrors.new_password && (
              <p className="text-[10px] text-rose-500 font-bold">{formErrors.new_password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-gray-450">Confirm New Password</Label>
            <div className="relative">
              <Input
                name="confirm_password"
                type={showPasswords.confirm ? "text" : "password"}
                value={form.confirm_password}
                onChange={handleChange}
                disabled={saving}
                className="rounded-xl border border-gray-300 pr-10 text-xs focus:outline-none"
              />
              <button
                type="button"
                onClick={() => toggleVisibility("confirm")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-650 cursor-pointer"
              >
                {showPasswords.confirm ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
              </button>
            </div>
            {formErrors.confirm_password && (
              <p className="text-[10px] text-rose-500 font-bold">{formErrors.confirm_password}</p>
            )}
          </div>

          <div className="flex justify-end pt-2">
            <Button
              type="submit"
              disabled={saving}
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold px-6 py-2.5 cursor-pointer disabled:opacity-50"
            >
              {saving ? "Updating..." : "Change Password"}
            </Button>
          </div>

        </form>
      </CardContent>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </Card>
  );
}

export default SecurityForm;
