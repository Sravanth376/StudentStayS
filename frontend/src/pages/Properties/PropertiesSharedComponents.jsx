import { FaStar, FaHome, FaGraduationCap, FaArrowLeft, FaArrowRight } from "react-icons/fa";

// 1. Trust Metrics Bar
export function TrustIndicator() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] uppercase tracking-wider font-extrabold text-slate-500 dark:text-slate-450 select-none">
      <span className="flex items-center gap-1.5 bg-slate-100/60 dark:bg-slate-900/60 px-3.5 py-2 rounded-full border border-slate-200/50 dark:border-slate-800">
        <FaStar className="text-amber-500 h-3.5 w-3.5" />
        <span>⭐ 4.8 Average Rating</span>
      </span>
      <span className="flex items-center gap-1.5 bg-slate-100/60 dark:bg-slate-900/60 px-3.5 py-2 rounded-full border border-slate-200/50 dark:border-slate-800">
        <FaHome className="text-indigo-500 h-3.5 w-3.5" />
        <span>800+ Verified Stays</span>
      </span>
      <span className="flex items-center gap-1.5 bg-slate-100/60 dark:bg-slate-900/60 px-3.5 py-2 rounded-full border border-slate-200/50 dark:border-slate-800">
        <FaGraduationCap className="text-emerald-500 h-3.5 w-3.5" />
        <span>10,000+ Happy Students</span>
      </span>
    </div>
  );
}

// 2. Custom Image Fallback
export function CustomImagePlaceholder() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900/60 p-6 text-center select-none">
      <span className="text-4xl mb-2">🏠</span>
      <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-200 leading-tight">Images Coming Soon</h4>
      <p className="text-[10px] text-slate-400 dark:text-slate-550 mt-1 max-w-[200px]">Owner will upload photos soon.</p>
    </div>
  );
}

// 3. Search Input Field wrapper
export function SearchInputField({ label, icon, children }) {
  return (
    <div className="flex flex-col space-y-1.5 w-full text-left">
      <label className="text-[10px] font-extrabold text-slate-450 dark:text-slate-500 uppercase tracking-wider pl-1.5">{label}</label>
      <div className="relative flex items-center w-full bg-card rounded-2xl border border-border focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
        <div className="absolute left-4 text-slate-400 dark:text-slate-500 flex items-center justify-center flex-shrink-0">
          {icon}
        </div>
        {children}
      </div>
    </div>
  );
}

// 4. Loading Skeleton
export function ListingSkeletonCard() {
  return (
    <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm animate-pulse space-y-4">
      <div className="h-56 bg-zinc-200 dark:bg-zinc-800 w-full"></div>
      <div className="p-5 space-y-4">
        <div className="flex justify-between items-center gap-4">
          <div className="h-5 bg-zinc-200 dark:bg-zinc-800 rounded-lg w-2/3"></div>
          <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded-lg w-12"></div>
        </div>
        <div className="space-y-2.5">
          <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded-lg w-full"></div>
          <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded-lg w-5/6"></div>
        </div>
        <div className="pt-3 border-t border-border flex items-center justify-between mt-2">
          <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded-lg w-24"></div>
          <div className="h-8 bg-zinc-200 dark:bg-zinc-800 rounded-lg w-20"></div>
        </div>
      </div>
    </div>
  );
}

// 5. Empty State
export function EmptyStateView({ onClear }) {
  return (
    <div className="max-w-md mx-auto text-center py-16 px-6 bg-card border border-border rounded-3xl shadow-sm space-y-4 animate-in fade-in duration-300">
      <span className="text-5xl block select-none">🔍</span>
      <div className="space-y-1">
        <h3 className="text-lg font-black text-foreground tracking-tight">No accommodations found</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          We couldn't find any stays matching your selected criteria. Try refining or resetting your search filters.
        </p>
      </div>
      {onClear && (
        <button
          onClick={onClear}
          className="inline-flex items-center justify-center bg-indigo-650 hover:bg-indigo-755 text-white text-xs font-bold px-5 py-3 rounded-xl cursor-pointer shadow-stripe transition hover:scale-[1.01]"
        >
          Clear Filters
        </button>
      )}
    </div>
  );
}

// 6. Pagination Controls
export function PaginationControls({ page, hasNext, hasPrev, onPageChange, total }) {
  if (!hasPrev && !hasNext) return null;
  return (
    <div className="flex items-center justify-center gap-4 pt-10 border-t border-border mt-10">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={!hasPrev}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-card hover:bg-slate-50 dark:hover:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-350 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer select-none"
      >
        <FaArrowLeft className="h-3 w-3" />
        <span>Previous</span>
      </button>
      <span className="text-xs font-bold text-slate-500 dark:text-slate-400 select-none">
        Page {page} {total > 0 && `(Total: ${total})`}
      </span>
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={!hasNext}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-card hover:bg-slate-50 dark:hover:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-350 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer select-none"
      >
        <span>Next</span>
        <FaArrowRight className="h-3 w-3" />
      </button>
    </div>
  );
}
