import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaHome, FaUserCircle, FaSun, FaMoon, FaLaptop } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";

function Navbar() {
  const { user, logout, isAuthenticated, isStudent, isOwner, isAdmin, isSuperuser } = useAuth();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-150 dark:border-slate-800 bg-glass dark:bg-slate-950/80 shadow-xs transition-all duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-black text-indigo-650 dark:text-indigo-400 hover:opacity-90 transition-opacity tracking-tight"
        >
          <FaHome className="text-3xl text-indigo-600 dark:text-indigo-400" />
          StudentStay
        </Link>

        {/* Dynamic Navigation Links */}
        <div className="hidden items-center gap-6 font-bold text-xs uppercase tracking-wider md:flex">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition-colors duration-150 ${
                isActive 
                  ? "text-indigo-600 dark:text-indigo-400 font-extrabold" 
                  : "text-slate-600 dark:text-slate-450 hover:text-indigo-650 dark:hover:text-indigo-400"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/properties"
            className={({ isActive }) =>
              `transition-colors duration-150 ${
                isActive 
                  ? "text-indigo-600 dark:text-indigo-400 font-extrabold" 
                  : "text-slate-600 dark:text-slate-450 hover:text-indigo-650 dark:hover:text-indigo-400"
              }`
            }
          >
            Properties
          </NavLink>

          {/* Student Dashboard & Actions */}
          {isStudent && (
            <>
              <NavLink
                to="/wishlist"
                className={({ isActive }) =>
                  `transition-colors duration-150 ${
                    isActive 
                      ? "text-indigo-600 dark:text-indigo-400 font-extrabold" 
                      : "text-slate-600 dark:text-slate-450 hover:text-indigo-650 dark:hover:text-indigo-400"
                  }`
                }
              >
                Wishlist
              </NavLink>
              <NavLink
                to="/student/dashboard"
                className={({ isActive }) =>
                  `transition-colors duration-150 ${
                    isActive 
                      ? "text-indigo-600 dark:text-indigo-400 font-extrabold" 
                      : "text-slate-600 dark:text-slate-450 hover:text-indigo-650 dark:hover:text-indigo-400"
                  }`
                }
              >
                Dashboard
              </NavLink>
            </>
          )}

          {/* Owner Dashboard & Actions */}
          {isOwner && (
            <>
              <NavLink
                to="/owner/dashboard"
                className={({ isActive }) =>
                  `transition-colors duration-150 ${
                    isActive 
                      ? "text-indigo-600 dark:text-indigo-400 font-extrabold" 
                      : "text-slate-600 dark:text-slate-450 hover:text-indigo-650 dark:hover:text-indigo-400"
                  }`
                }
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/owner/my-properties"
                className={({ isActive }) =>
                  `transition-colors duration-150 ${
                    isActive 
                      ? "text-indigo-600 dark:text-indigo-400 font-extrabold" 
                      : "text-slate-600 dark:text-slate-450 hover:text-indigo-650 dark:hover:text-indigo-400"
                  }`
                }
              >
                My Properties
              </NavLink>
              <NavLink
                to="/owner/bookings"
                className={({ isActive }) =>
                  `transition-colors duration-150 ${
                    isActive 
                      ? "text-indigo-600 dark:text-indigo-400 font-extrabold" 
                      : "text-slate-600 dark:text-slate-450 hover:text-indigo-650 dark:hover:text-indigo-400"
                  }`
                }
              >
                Booking Requests
              </NavLink>
            </>
          )}

          {(isAdmin || isSuperuser) && (
            <NavLink
              to="/admin/dashboard"
              className={({ isActive }) =>
                `transition-colors duration-150 ${
                  isActive 
                    ? "text-indigo-600 dark:text-indigo-400 font-extrabold" 
                    : "text-slate-600 dark:text-slate-450 hover:text-indigo-650 dark:hover:text-indigo-400"
                }`
              }
            >
              Admin Dashboard
            </NavLink>
          )}
        </div>

        {/* Action Panel / Theme Switcher Section */}
        <div className="flex items-center gap-3">
          
          {/* Theme switcher toggle widget */}
          <div className="relative">
            <button
              onClick={() => setThemeOpen(!themeOpen)}
              className="p-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer focus:outline-none flex items-center justify-center shadow-2xs select-none"
              aria-label="Toggle theme mode"
            >
              {theme === "light" && <FaSun className="h-3.5 w-3.5 text-amber-500" />}
              {theme === "dark" && <FaMoon className="h-3.5 w-3.5 text-indigo-400" />}
              {theme === "system" && <FaLaptop className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />}
            </button>

            {themeOpen && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setThemeOpen(false)}
                ></div>
                <div className="absolute right-0 mt-2.5 w-36 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 p-1.5 shadow-airbnb animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                  <button
                    onClick={() => {
                      setTheme("light");
                      setThemeOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                      theme === "light" 
                        ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400" 
                        : "text-slate-650 dark:text-slate-400 hover:bg-slate-55 dark:hover:bg-slate-900"
                    }`}
                  >
                    <FaSun className="h-3.5 w-3.5" />
                    <span>Light</span>
                  </button>
                  <button
                    onClick={() => {
                      setTheme("dark");
                      setThemeOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                      theme === "dark" 
                        ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400" 
                        : "text-slate-650 dark:text-slate-400 hover:bg-slate-55 dark:hover:bg-slate-900"
                    }`}
                  >
                    <FaMoon className="h-3.5 w-3.5" />
                    <span>Dark</span>
                  </button>
                  <button
                    onClick={() => {
                      setTheme("system");
                      setThemeOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                      theme === "system" 
                        ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400" 
                        : "text-slate-650 dark:text-slate-400 hover:bg-slate-55 dark:hover:bg-slate-900"
                    }`}
                  >
                    <FaLaptop className="h-3.5 w-3.5" />
                    <span>System</span>
                  </button>
                </div>
              </>
            )}
          </div>

          {isAuthenticated ? (
            <div className="relative">
              {/* Clickable Identity Wrapper */}
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-3 hover:opacity-85 transition-opacity focus:outline-none select-none cursor-pointer text-left"
              >
                <div className="hidden lg:flex flex-col text-right">
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                    {user.email ? user.email.split("@")[0] : "user"}
                  </span>
                  <span className="text-[10px] font-bold tracking-wider text-indigo-650 dark:text-indigo-400 uppercase leading-none mt-0.5">
                    {isSuperuser ? "superuser" : user.role}
                  </span>
                </div>
                <FaUserCircle className="text-2xl text-indigo-600 dark:text-indigo-400" />
              </button>

              {/* Dropdown Overlay Menu */}
              {dropdownOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setDropdownOpen(false)}
                  ></div>
                  <div className="absolute right-0 top-[120%] w-56 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 p-2.5 shadow-airbnb animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                    
                    {/* User Identity Chip inside Dropdown */}
                    <div className="px-3.5 py-2.5 border-b border-slate-100 dark:border-slate-800 flex flex-col">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-tight">
                        {user.email ? user.email.split("@")[0] : "user"}
                      </span>
                      <span className="text-[9px] font-black tracking-wider text-indigo-650 dark:text-indigo-400 uppercase mt-1">
                        {isSuperuser ? "superuser" : user.role}
                      </span>
                    </div>

                    <div className="py-1.5 flex flex-col">
                      {/* Shared Dashboard Link */}
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          const route = isSuperuser || isAdmin ? "/admin/dashboard" : isOwner ? "/owner/dashboard" : "/student/dashboard";
                          navigate(route);
                        }}
                        className="w-full text-left px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-350 rounded-xl text-xs font-bold transition-all cursor-pointer"
                      >
                        Dashboard
                      </button>

                      {/* Shared My Profile Link */}
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          navigate("/profile");
                        }}
                        className="w-full text-left px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-350 rounded-xl text-xs font-bold transition-all cursor-pointer"
                      >
                        My Profile
                      </button>

                      {/* Role-Specific Items */}
                      {isStudent && (
                        <>
                          <button
                            onClick={() => {
                              setDropdownOpen(false);
                              navigate("/wishlist");
                            }}
                            className="w-full text-left px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-350 rounded-xl text-xs font-bold transition-all cursor-pointer"
                          >
                            Wishlist
                          </button>
                          <button
                            onClick={() => {
                              setDropdownOpen(false);
                              navigate("/student/dashboard");
                            }}
                            className="w-full text-left px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-350 rounded-xl text-xs font-bold transition-all cursor-pointer"
                          >
                            My Bookings
                          </button>
                        </>
                      )}

                      {isOwner && (
                        <>
                          <button
                            onClick={() => {
                              setDropdownOpen(false);
                              navigate("/owner/my-properties");
                            }}
                            className="w-full text-left px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-350 rounded-xl text-xs font-bold transition-all cursor-pointer"
                          >
                            My Properties
                          </button>
                          <button
                            onClick={() => {
                              setDropdownOpen(false);
                              navigate("/owner/bookings");
                            }}
                            className="w-full text-left px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-350 rounded-xl text-xs font-bold transition-all cursor-pointer"
                          >
                            Booking Requests
                          </button>
                        </>
                      )}

                      {isAdmin && !isSuperuser && (
                        <button
                          onClick={() => {
                            setDropdownOpen(false);
                            navigate("/admin/dashboard?tab=users");
                          }}
                          className="w-full text-left px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-350 rounded-xl text-xs font-bold transition-all cursor-pointer"
                        >
                          User Management
                        </button>
                      )}

                      {isSuperuser && (
                        <>
                          <button
                            onClick={() => {
                              setDropdownOpen(false);
                              navigate("/admin/dashboard?tab=health");
                            }}
                            className="w-full text-left px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-350 rounded-xl text-xs font-bold transition-all cursor-pointer"
                          >
                            System Health
                          </button>
                          <button
                            onClick={() => {
                              setDropdownOpen(false);
                              navigate("/admin/dashboard?tab=logs");
                            }}
                            className="w-full text-left px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-350 rounded-xl text-xs font-bold transition-all cursor-pointer"
                          >
                            Audit Logs
                          </button>
                        </>
                      )}
                    </div>

                    {/* Logout Separator */}
                    <div className="border-t border-slate-100 dark:border-slate-800 pt-1.5 mt-1 flex flex-col">
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          handleLogout();
                        }}
                        className="w-full text-left px-3.5 py-2 hover:bg-rose-50/50 dark:hover:bg-rose-950/20 text-rose-500 hover:text-rose-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
                      >
                        Logout
                      </button>
                    </div>

                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <NavLink
                to="/login"
                className="text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-extrabold text-xs uppercase tracking-wider px-2 py-1.5 transition-colors"
              >
                Login
              </NavLink>
              <Button asChild className="cursor-pointer rounded-xl text-xs font-bold px-4 py-2 select-none">
                <Link to="/register">Register</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;