import { FaArrowRight, FaMapMarkerAlt, FaShieldAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50/20 via-background to-indigo-950/10 dark:from-indigo-950/20 dark:via-background dark:to-slate-900/20 border-b border-border transition-colors duration-300">
      {/* Background Blur elements */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-200 dark:bg-indigo-950 opacity-20 blur-3xl"></div>
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-blue-200 dark:bg-blue-950 opacity-20 blur-3xl"></div>

      <div className="relative mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-between gap-16 px-6 py-20 lg:flex-row">

        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900 px-4 py-2 text-sm font-semibold text-indigo-700 dark:text-indigo-400">
            <FaShieldAlt />
            Verified Student Accommodation
          </span>

          <h1 className="mt-8 text-6xl font-black leading-tight text-foreground lg:text-7xl tracking-tight">
            Find Your
            <span className="text-indigo-600 dark:text-indigo-400"> Perfect </span>
            Student Home.
          </h1>

          <p className="mt-8 text-lg leading-8 text-slate-650 dark:text-slate-400">
            Discover verified PGs, hostels and student rooms with transparent
            pricing, genuine reviews and instant booking.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <button 
              onClick={() => navigate("/properties")}
              className="rounded-2xl bg-indigo-650 hover:bg-indigo-755 text-white px-8 py-4 font-bold text-xs uppercase tracking-wider shadow-stripe hover-lift transition-premium cursor-pointer"
            >
              Explore Properties
            </button>

            <button 
              onClick={() => navigate("/properties")}
              className="flex items-center gap-2 rounded-2xl border border-border bg-card text-foreground px-8 py-4 font-bold text-xs uppercase tracking-wider hover-lift transition-premium cursor-pointer"
            >
              Learn More
              <FaArrowRight />
            </button>

          </div>

          <div className="mt-14 flex gap-10">

            <div>
              <h2 className="text-3xl font-bold text-foreground">250+</h2>
              <p className="text-slate-500 dark:text-slate-450 text-xs font-semibold uppercase tracking-wider">Properties</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground">5K+</h2>
              <p className="text-slate-500 dark:text-slate-450 text-xs font-semibold uppercase tracking-wider">Students</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground">20+</h2>
              <p className="text-slate-500 dark:text-slate-450 text-xs font-semibold uppercase tracking-wider">Cities</p>
            </div>

          </div>
        </motion.div>

        {/* Right column */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative"
        >
          <div className="w-[420px] rounded-[32px] bg-card p-6 shadow-airbnb border border-border hover-lift transition-premium">

            <img
              src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900"
              alt="Room"
              className="h-72 w-full rounded-2xl object-cover"
            />

            <div className="mt-6">

              <div className="mb-4 flex items-center justify-between">

                <span className="rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900 px-3 py-1 text-xs font-extrabold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide">
                  Verified
                </span>

                <span className="font-bold text-xs text-slate-700 dark:text-slate-300 flex items-center gap-1">
                  ⭐ 4.9
                </span>

              </div>

              <h3 className="text-2xl font-black text-foreground leading-tight">
                Premium Student Room
              </h3>

              <p className="mt-2 flex items-center gap-2 text-xs font-semibold text-slate-550 dark:text-slate-400">
                <FaMapMarkerAlt />
                Hyderabad
              </p>

              <div className="mt-8 flex items-center justify-between">

                <span className="text-3xl font-black text-indigo-650 dark:text-indigo-400">
                  ₹6,500
                </span>

                <button 
                  onClick={() => navigate("/properties")}
                  className="rounded-2xl bg-indigo-650 hover:bg-indigo-755 text-white px-5 py-3 text-xs font-bold transition hover:scale-[1.02] cursor-pointer"
                >
                  View Details
                </button>

              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;