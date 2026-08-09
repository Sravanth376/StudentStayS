import { FaStar, FaMapMarkerAlt, FaRoute } from "react-icons/fa";

// 1. Property Badge
export function PropertyBadge({ text, variant = "info" }) {
  const styles = {
    info: "bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900 text-indigo-700 dark:text-indigo-400",
    success: "bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900 text-emerald-700 dark:text-emerald-400",
    warning: "bg-amber-50 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900 text-amber-700 dark:text-amber-400",
    rose: "bg-rose-50 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900 text-rose-700 dark:text-rose-400",
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold tracking-wide uppercase ${styles[variant] || styles.info}`}>
      {text}
    </span>
  );
}

// 2. Property Image Wrapper
export function PropertyImage({ src, title, className = "h-44", children }) {
  return (
    <div className={`bg-slate-50 dark:bg-slate-900 overflow-hidden relative group/img ${className}`}>
      {src ? (
        <img
          src={src}
          alt={title || "Property image"}
          className="w-full h-full object-cover transition-all duration-300 group-hover/img:scale-103"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-slate-400 dark:text-slate-500 text-xs font-semibold">
          No Photograph Provided
        </div>
      )}
      {children}
    </div>
  );
}

// 3. Property Price Label
export function PropertyPrice({ price, className = "text-base font-black text-indigo-650 dark:text-indigo-400" }) {
  const formatted = parseFloat(price || 0).toLocaleString();
  return (
    <span className={className}>
      ₹{formatted} <span className="text-[9px] font-semibold text-slate-550 dark:text-slate-450 uppercase tracking-wider leading-none">/ mo</span>
    </span>
  );
}

// 4. Property Rating Indicator
export function PropertyRating({ rating, count }) {
  const val = parseFloat(rating || 0);
  return (
    <div className="flex items-center gap-0.5 text-xs text-amber-500 font-bold flex-shrink-0 select-none">
      <FaStar className="fill-amber-500 h-3.5 w-3.5" />
      <span className="text-slate-800 dark:text-slate-200">{val > 0 ? val.toFixed(1) : "N/A"}</span>
      {count !== undefined && count > 0 && (
        <span className="text-[9px] text-slate-500 dark:text-slate-450 font-normal ml-0.5">({count})</span>
      )}
    </div>
  );
}

// 5. Property Metadata (Location, Campus distance)
export function PropertyMeta({ address, city, distance }) {
  return (
    <div className="space-y-1.5 w-full">
      <div className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400">
        <FaMapMarkerAlt className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500 flex-shrink-0" />
        <span className="line-clamp-1 font-medium">{address}, {city}</span>
      </div>
      {distance !== undefined && distance !== null && (
        <div className="flex items-center gap-1.5 text-[10px] text-slate-550 dark:text-slate-400 font-extrabold bg-slate-50 dark:bg-slate-900/60 p-2 rounded-xl border border-slate-100 dark:border-slate-800/80">
          <FaRoute className="text-slate-405 dark:text-slate-500 flex-shrink-0" />
          <span>{distance.toFixed(1)} km to campus</span>
        </div>
      )}
    </div>
  );
}
