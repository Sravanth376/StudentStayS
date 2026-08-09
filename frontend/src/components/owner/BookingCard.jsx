import { FaCheck, FaTimes } from "react-icons/fa";
import BookingStatusBadge from "./BookingStatusBadge";

function BookingCard({ booking, onApprove, onReject, busy }) {
  const isPending = booking.status === "PENDING";

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-3">
          <h3 className="truncate text-lg font-semibold text-gray-900">
            {booking.property_title}
          </h3>
          <BookingStatusBadge status={booking.status} />
        </div>

        <p className="text-sm text-gray-500">
          Student: <span className="font-medium text-gray-700">{booking.student}</span>
        </p>

        <p className="text-xs text-gray-400">
          Requested on {new Date(booking.created_at).toLocaleDateString()}
        </p>
      </div>

      {isPending && (
        <div className="flex shrink-0 items-center gap-3">
          <button
            onClick={() => onApprove(booking.id)}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700 disabled:opacity-50"
          >
            <FaCheck />
            Approve
          </button>

          <button
            onClick={() => onReject(booking.id)}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:opacity-50"
          >
            <FaTimes />
            Reject
          </button>
        </div>
      )}
    </div>
  );
}

export default BookingCard;
