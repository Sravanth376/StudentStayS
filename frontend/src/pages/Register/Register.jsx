import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { registerUser } from "@/services/authService";
import { useNavigate, Link } from "react-router-dom";
import Toast from "@/components/common/Toast";

function Register() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "student", // student or owner
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  // Dynamic Frontend Form Validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.first_name.trim()) newErrors.first_name = "First name is required";
    if (!formData.last_name.trim()) newErrors.last_name = "Last name is required";

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+?[0-9]{10,15}$/.test(formData.phone.trim())) {
      newErrors.phone = "Phone must contain 10-15 digits";
    }

    const pwd = formData.password;
    if (!pwd) {
      newErrors.password = "Password is required";
    } else {
      if (pwd.length < 8) {
        newErrors.password = "Password must be at least 8 characters long";
      } else if (!/[A-Z]/.test(pwd)) {
        newErrors.password = "Must contain at least one uppercase letter";
      } else if (!/[a-z]/.test(pwd)) {
        newErrors.password = "Must contain at least one lowercase letter";
      } else if (!/[0-9]/.test(pwd) && !/[^A-Za-z0-9]/.test(pwd)) {
        newErrors.password = "Must contain at least one number or special character";
      }
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const isValid = validateForm();
    if (!isValid) return;

    try {
      setLoading(true);
      
      // Compile validated fields
      const payload = {
        first_name: formData.first_name.trim(),
        last_name: formData.last_name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        password: formData.password,
        role: formData.role,
      };

      await registerUser(payload);
      
      showToast("Registration successful! Redirecting you to login...", "success");
      
      // After success delay, redirect to Login, passing email to pre-fill form
      setTimeout(() => {
        navigate("/login", { state: { email: payload.email } });
      }, 2000);

    } catch (err) {
      console.error(err);
      
      // Parse backend validation message response dictionary
      const apiErrors = err.response?.data || {};
      const newErrors = {};

      if (typeof apiErrors === "object") {
        Object.keys(apiErrors).forEach((key) => {
          const val = apiErrors[key];
          newErrors[key] = Array.isArray(val) ? val[0] : val;
        });
      }

      setErrors(newErrors);
      showToast(newErrors.error || newErrors.email || newErrors.phone || newErrors.password || "Registration failed.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8 animate-in fade-in duration-300">
      <Card className="w-full max-w-lg rounded-3xl border border-border shadow-sm bg-card overflow-hidden">
        <CardHeader className="space-y-1 p-6 md:p-8 text-center border-b border-border">
          <CardTitle className="text-2xl font-black text-foreground tracking-tight">Create your account</CardTitle>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-1">Get started on StudentStay</p>
        </CardHeader>

        <CardContent className="p-6 md:p-8 space-y-5">
          <form onSubmit={handleRegister} className="space-y-4">
            
            {/* Row: First and Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="first_name" className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">First Name</Label>
                <Input
                  id="first_name"
                  name="first_name"
                  type="text"
                  placeholder="John"
                  value={formData.first_name}
                  onChange={handleChange}
                  disabled={loading}
                  className={`rounded-xl border ${errors.first_name ? "border-rose-500 bg-rose-50/30" : "border-gray-300"} text-xs focus:outline-none`}
                />
                {errors.first_name && <p className="text-[10px] text-rose-600 font-bold">{errors.first_name}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="last_name" className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">Last Name</Label>
                <Input
                  id="last_name"
                  name="last_name"
                  type="text"
                  placeholder="Doe"
                  value={formData.last_name}
                  onChange={handleChange}
                  disabled={loading}
                  className={`rounded-xl border ${errors.last_name ? "border-rose-500 bg-rose-50/30" : "border-gray-300"} text-xs focus:outline-none`}
                />
                {errors.last_name && <p className="text-[10px] text-rose-600 font-bold">{errors.last_name}</p>}
              </div>
            </div>

            {/* Email Address */}
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">Email Address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="john.doe@example.com"
                value={formData.email}
                onChange={handleChange}
                disabled={loading}
                className={`rounded-xl border ${errors.email ? "border-rose-500 bg-rose-50/30" : "border-gray-300"} text-xs focus:outline-none`}
              />
              {errors.email && <p className="text-[10px] text-rose-600 font-bold">{errors.email}</p>}
            </div>

            {/* Phone Number */}
            <div className="space-y-1.5">
              <Label htmlFor="phone" className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">Phone Number</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="9876543210"
                value={formData.phone}
                onChange={handleChange}
                disabled={loading}
                className={`rounded-xl border ${errors.phone ? "border-rose-500 bg-rose-50/30" : "border-gray-300"} text-xs focus:outline-none`}
              />
              {errors.phone && <p className="text-[10px] text-rose-600 font-bold">{errors.phone}</p>}
            </div>

            {/* Password Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Password */}
              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    disabled={loading}
                    className={`rounded-xl border pr-10 ${errors.password ? "border-rose-500 bg-rose-50/30" : "border-gray-300"} text-xs focus:outline-none`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    {showPassword ? <FaEyeSlash className="h-3.5 w-3.5" /> : <FaEye className="h-3.5 w-3.5" />}
                  </button>
                </div>
                {errors.password && <p className="text-[10px] text-rose-600 font-bold leading-normal">{errors.password}</p>}
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <Label htmlFor="confirmPassword" className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">Confirm Password</Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    disabled={loading}
                    className={`rounded-xl border pr-10 ${errors.confirmPassword ? "border-rose-500 bg-rose-50/30" : "border-gray-300"} text-xs focus:outline-none`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((p) => !p)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    {showConfirmPassword ? <FaEyeSlash className="h-3.5 w-3.5" /> : <FaEye className="h-3.5 w-3.5" />}
                  </button>
                </div>
                {errors.confirmPassword && <p className="text-[10px] text-rose-600 font-bold">{errors.confirmPassword}</p>}
              </div>
            </div>

            {/* Select Role */}
            <div className="space-y-1.5">
              <Label className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">Are you joining as a Student or Owner?</Label>
              <div className="grid grid-cols-2 gap-3.5">
                
                <button
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, role: "student" }))}
                  disabled={loading}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all cursor-pointer select-none ${
                    formData.role === "student"
                      ? "border-indigo-650 bg-indigo-50/30 text-indigo-750 font-extrabold shadow-2xs"
                      : "border-gray-250 bg-white text-gray-500 hover:bg-slate-50 hover:text-gray-900"
                  }`}
                >
                  <span className="text-xs">Student</span>
                  <span className="text-[8px] text-gray-400 font-semibold mt-0.5">Looking for stays</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, role: "owner" }))}
                  disabled={loading}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all cursor-pointer select-none ${
                    formData.role === "owner"
                      ? "border-indigo-650 bg-indigo-50/30 text-indigo-750 font-extrabold shadow-2xs"
                      : "border-gray-250 bg-white text-gray-500 hover:bg-slate-50 hover:text-gray-900"
                  }`}
                >
                  <span className="text-xs">Property Owner</span>
                  <span className="text-[8px] text-gray-400 font-semibold mt-0.5">List accommodation</span>
                </button>

              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl py-3 text-xs font-black shadow-xs tracking-wide uppercase transition-all duration-200 cursor-pointer disabled:opacity-50 select-none mt-2"
            >
              {loading ? "Registering..." : "Create Account"}
            </Button>
          </form>

          {/* Login Redirection link */}
          <div className="text-center pt-2">
            <p className="text-xs font-medium text-gray-500">
              Already have an account?{" "}
              <Link to="/login" className="text-indigo-650 hover:underline font-extrabold">
                Log in here
              </Link>
            </p>
          </div>

        </CardContent>
      </Card>

      {/* Toast Notification Overlays */}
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

export default Register;
