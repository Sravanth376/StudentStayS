import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";
import { useNavigate, useLocation, Link } from "react-router-dom";

function Login() {
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || "");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Original login flow retained below for restoration after the review period:
  // const handleLogin = async () => {
  //   const isValid = validateForm();
  //   if (!isValid) return;
  //
  //   try {
  //     setLoading(true);
  //     const normalizedEmail = email.trim().toLowerCase();
  //     const userProfile = await login(normalizedEmail, password);
  //
  //     if (userProfile.is_superuser || userProfile.is_staff || userProfile.role === "admin") {
  //       navigate("/admin/dashboard");
  //     } else if (userProfile.role === "student") {
  //       navigate("/student/dashboard");
  //     } else if (userProfile.role === "owner") {
  //       navigate("/owner/dashboard");
  //     }
  //   } catch (error) {
  //     console.error(error);
  //     setErrors({ api: error.response?.data?.error || "Invalid email or password" });
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleLogin = async () => {
    const isValid = validateForm();
    if (!isValid) return;

    try {
      setLoading(true);
      const normalizedEmail = email.trim().toLowerCase();
      const userProfile = await login(normalizedEmail, password);

      if (userProfile.role === "owner") {
        navigate("/owner/dashboard");
      }
    } catch (error) {
      console.error(error);
      setErrors({ api: error.response?.data?.error || "Invalid email or password" });
    } finally {
      setLoading(false);
    }
  };

  const handleDemoOwnerLogin = async () => {
    try {
      setLoading(true);
      const userProfile = await login("owner@demo.local", "demo123");
      if (userProfile.role === "owner") {
        navigate("/owner/dashboard");
      }
    } catch (error) {
      console.error(error);
      setErrors({ api: "Demo owner login failed. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[85vh] items-center justify-center bg-background p-6">
      <Card className="w-full max-w-md rounded-[32px] border border-border bg-card p-3.5 shadow-airbnb">
        <CardHeader className="space-y-1.5 text-center">
          <CardTitle className="text-3xl font-black text-foreground tracking-tight leading-none">
            Welcome Back 👋
          </CardTitle>
          <p className="text-xs font-semibold text-slate-500">
            Sign in to your StudentStay account
          </p>
        </CardHeader>

        <CardContent>
          <div className="space-y-5">
            {errors.api && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold rounded-2xl p-3.5 text-center animate-in fade-in duration-200">
                {errors.api}
              </div>
            )}
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-450" htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-xl border border-gray-300 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
              {errors.email && (
                <p className="text-[10px] text-rose-500 font-bold">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-450" htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="rounded-xl border border-gray-300 pr-10 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 cursor-pointer"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.password && (
                <p className="text-[10px] text-rose-500 font-bold">
                  {errors.password}
                </p>
              )}
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[10px] font-semibold text-amber-800">
              Temporary review mode: use owner@demo.local / demo123 to open the owner dashboard.
            </div>

            <Button
              className="w-full bg-indigo-650 hover:bg-indigo-755 text-white rounded-xl text-xs font-bold py-3 mt-4 cursor-pointer"
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>

            <Button
              variant="outline"
              className="w-full rounded-xl border border-indigo-200 bg-white text-indigo-700 text-xs font-bold py-3 cursor-pointer hover:bg-indigo-50"
              onClick={handleDemoOwnerLogin}
              disabled={loading}
            >
              Demo Owner Login
            </Button>

            <div className="text-center text-xs font-semibold text-slate-500 pt-2 border-t border-slate-50">
              Don't have an account?{" "}
              <Link to="/register" className="text-indigo-650 hover:underline font-extrabold ml-0.5">
                Sign Up
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default Login;