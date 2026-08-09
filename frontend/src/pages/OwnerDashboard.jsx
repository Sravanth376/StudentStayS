import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getOwnerDashboard } from "@/services/propertyService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  FaHome, 
  FaListAlt, 
  FaHourglassHalf, 
  FaCheckCircle, 
  FaTimesCircle, 
  FaPlus, 
  FaArrowRight, 
  FaRegCheckCircle 
} from "react-icons/fa";

function OwnerDashboard() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const data = await getOwnerDashboard();
      setStats(data);
    } catch (error) {
      console.error("Dashboard error:", error);
      setStats({});
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12 min-h-screen space-y-8 animate-pulse">
        <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-2xl w-48"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {Array.from({ length: 5 }).map((_, idx) => (
            <div key={idx} className="h-24 bg-slate-200 dark:bg-slate-800 rounded-2xl"></div>
          ))}
        </div>
        <div className="h-48 bg-slate-200 dark:bg-slate-800 rounded-3xl w-full"></div>
      </div>
    );
  }

  const metrics = [
    {
      label: "Properties Listed",
      value: stats?.total_properties ?? 0,
      icon: <FaHome className="text-indigo-650 dark:text-indigo-400 h-5 w-5" />,
      bg: "bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100/50 dark:border-indigo-900/50",
    },
    {
      label: "Total Bookings",
      value: stats?.total_bookings ?? 0,
      icon: <FaListAlt className="text-blue-650 dark:text-blue-400 h-5 w-5" />,
      bg: "bg-blue-50 dark:bg-blue-950/40 border border-blue-100/50 dark:border-blue-900/50",
    },
    {
      label: "Pending Applications",
      value: stats?.pending_bookings ?? 0,
      icon: <FaHourglassHalf className="text-amber-655 dark:text-amber-400 h-5 w-5" />,
      bg: "bg-amber-50 dark:bg-amber-950/40 border border-amber-100/50 dark:border-amber-900/50",
    },
    {
      label: "Approved requests",
      value: stats?.approved_bookings ?? 0,
      icon: <FaCheckCircle className="text-emerald-650 dark:text-emerald-400 h-5 w-5" />,
      bg: "bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100/50 dark:border-emerald-900/50",
    },
    {
      label: "Rejected requests",
      value: stats?.rejected_bookings ?? 0,
      icon: <FaTimesCircle className="text-rose-650 dark:text-rose-400 h-5 w-5" />,
      bg: "bg-rose-50 dark:bg-rose-950/40 border border-rose-100/50 dark:border-rose-900/50",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 min-h-screen">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-border pb-6 mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-foreground tracking-tight">Host Dashboard</h1>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 font-medium">
            Manage your student PG accommodations, approve booking requests, and audit earnings.
          </p>
        </div>
        <button
          onClick={() => navigate("/add-property")}
          className="flex items-center gap-2 bg-indigo-650 hover:bg-indigo-755 text-white px-5 py-3 rounded-2xl text-xs font-bold transition-all shadow-xs cursor-pointer select-none self-start md:self-center shadow-stripe"
        >
          <FaPlus />
          Add Property Listing
        </button>
      </div>

      <div className="space-y-8">
        
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {metrics.map((card, idx) => (
            <div
              key={idx}
              className="bg-card border border-border rounded-2xl p-5 shadow-2xs flex items-center justify-between hover:shadow-xs hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="space-y-1">
                <span className="text-[9px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{card.label}</span>
                <p className="text-2xl font-black text-foreground leading-tight">{card.value}</p>
              </div>
              <div className={`p-3 rounded-xl ${card.bg}`}>{card.icon}</div>
            </div>
          ))}
        </div>

        {/* Action Panel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <Card className="rounded-3xl border border-border bg-card shadow-sm hover:shadow-md transition-all">
            <CardHeader className="p-6 border-b border-border flex flex-row items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100/50 dark:border-indigo-900/50">
                <FaHome className="text-indigo-650 dark:text-indigo-400 h-5 w-5" />
              </div>
              <CardTitle className="text-sm font-black text-foreground uppercase leading-none tracking-tight">Accommodation Listings</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                Add new hostels, PG accommodations, or apartments. Inplace-edit listings details, capacities, images, and prices.
              </p>
              <button
                onClick={() => navigate("/owner/my-properties")}
                className="w-full flex items-center justify-between p-3 border border-border hover:border-indigo-400 hover:bg-indigo-50/25 dark:hover:bg-indigo-950/20 rounded-xl text-xs font-bold transition-all cursor-pointer text-slate-700 dark:text-slate-300 hover:text-indigo-850 dark:hover:text-indigo-400"
              >
                <span>View Listed Properties</span>
                <FaArrowRight />
              </button>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border border-border bg-card shadow-sm hover:shadow-md transition-all">
            <CardHeader className="p-6 border-b border-border flex flex-row items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100/50 dark:border-blue-900/50">
                <FaListAlt className="text-blue-650 dark:text-blue-400 h-5 w-5" />
              </div>
              <CardTitle className="text-sm font-black text-foreground uppercase leading-none tracking-tight">Booking Requests</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                Moderate incoming housing applications. Approve requests to instantly expose secure host contact numbers and emails.
              </p>
              <button
                onClick={() => navigate("/owner/bookings")}
                className="w-full flex items-center justify-between p-3 border border-border hover:border-blue-400 hover:bg-blue-50/25 dark:hover:bg-blue-950/20 rounded-xl text-xs font-bold transition-all cursor-pointer text-slate-700 dark:text-slate-300 hover:text-blue-850 dark:hover:text-blue-400"
              >
                <span>Moderate Booking Requests</span>
                <FaArrowRight />
              </button>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border border-border bg-card shadow-sm hover:shadow-md transition-all">
            <CardHeader className="p-6 border-b border-border flex flex-row items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100/50 dark:border-emerald-900/50">
                <FaRegCheckCircle className="text-emerald-650 dark:text-emerald-400 h-5 w-5" />
              </div>
              <CardTitle className="text-sm font-black text-foreground uppercase leading-none tracking-tight">Host Account Settings</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                Update host profile settings, listing parameters, average reviews rating scores, and security credentials.
              </p>
              <button
                onClick={() => navigate("/profile")}
                className="w-full flex items-center justify-between p-3 border border-border hover:border-emerald-400 hover:bg-emerald-50/25 dark:hover:bg-emerald-950/20 rounded-xl text-xs font-bold transition-all cursor-pointer text-slate-700 dark:text-slate-300 hover:text-emerald-850 dark:hover:text-emerald-400"
              >
                <span>Edit Host Profile Details</span>
                <FaArrowRight />
              </button>
            </CardContent>
          </Card>

        </div>

      </div>

    </div>
  );
}

export default OwnerDashboard;