import { Link } from "react-router-dom";
import { FaCalendarAlt, FaEnvelopeOpenText } from "react-icons/fa";

function BookingItem({ booking, onContactHost }) {
  const formattedDate = new Date(booking.created_at).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const isApproved = booking.status === "APPROVED";

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs hover:shadow-sm transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-in fade-in duration-200">
      <div className="space-y-2 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-bold text-gray-905 tracking-tight">
            {booking.property_title || `Listing ID: ${booking.property}`}
          </h3>
          <span
            className={`px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wide border ${
              isApproved
                ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                : booking.status === "REJECTED"
                ? "bg-rose-50 text-rose-700 border-rose-100"
                : "bg-amber-50 text-amber-700 border-amber-100"
            }`}
          >
            {booking.status}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-500">
          <div className="flex items-center gap-1.5">
            <FaCalendarAlt className="text-gray-400" />
            <span>Applied {formattedDate}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2.5 w-full sm:w-auto">
        <Link
          to={`/properties/${booking.property}`}
          className="flex-1 sm:flex-none text-center bg-gray-50 hover:bg-gray-100 text-gray-705 border border-gray-250 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
        >
          View Listing
        </Link>
        {isApproved && (
          <button
            onClick={() => onContactHost(booking)}
            className="flex-1 sm:flex-none bg-indigo-50 hover:bg-indigo-100 text-indigo-705 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
          >
            <FaEnvelopeOpenText />
            <span>Contact Host</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default BookingItem;
