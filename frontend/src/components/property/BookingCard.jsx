import { Link } from "react-router-dom";
import { FaCheckCircle, FaExclamationCircle } from "react-icons/fa";

function BookingCard({ property, user, bookingStatus, onBook, bookingLoading }) {
  const isAvailable = property.is_available && property.available_rooms > 0;
  const isOwner = user && user.id === property.owner;
  const isStudent = user && user.role === "student";

  return (
    <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-md md:sticky md:top-24 space-y-5">
      <div className="flex items-baseline justify-between border-b border-gray-100 pb-4">
        <div>
          <span className="text-2xl font-black text-gray-950">₹{parseFloat(property.rent).toLocaleString()}</span>
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide"> / month</span>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-extrabold tracking-wide uppercase ${
            isAvailable
              ? "bg-emerald-55 text-emerald-700 border border-emerald-100"
              : "bg-rose-55 text-rose-700 border border-rose-100"
          }`}
        >
          {isAvailable ? "Available" : "Full"}
        </span>
      </div>

      <div className="space-y-3">
        {isOwner ? (
          <div className="bg-indigo-50 border border-indigo-150 rounded-2xl p-4 text-center">
            <p className="text-xs font-bold text-indigo-850">You list this property profile</p>
            <Link
              to={`/owner/properties/${property.id}/edit`}
              className="mt-3 block w-full bg-indigo-600 hover:bg-indigo-700 text-white text-center py-3 rounded-xl text-sm font-semibold transition-all shadow-sm"
            >
              Modify Listing Details
            </Link>
          </div>
        ) : bookingStatus ? (
          <div className="rounded-2xl border p-4 text-center space-y-2.5 bg-gray-50/50 border-gray-150">
            <div className="flex items-center justify-center gap-1.5">
              {bookingStatus === "APPROVED" ? (
                <FaCheckCircle className="text-emerald-500 h-5 w-5" />
              ) : (
                <FaExclamationCircle className="text-amber-500 h-5 w-5" />
              )}
              <span className="text-sm font-bold text-gray-805 uppercase tracking-wide">
                Booking Status
              </span>
            </div>
            <p
              className={`text-sm font-extrabold px-3 py-1.5 rounded-full inline-block ${
                bookingStatus === "APPROVED"
                  ? "bg-emerald-100 text-emerald-750"
                  : bookingStatus === "REJECTED"
                  ? "bg-rose-100 text-rose-750"
                  : "bg-amber-100 text-amber-750"
              }`}
            >
              {bookingStatus}
            </p>
            <p className="text-[11px] text-gray-450 mt-1 leading-normal">
              {bookingStatus === "PENDING"
                ? "The property host has been notified. We will update you here as soon as they respond."
                : bookingStatus === "APPROVED"
                ? "Your booking request is approved! Contact host details are now revealed."
                : "Your booking request was declined. Explore similar accommodations nearby."}
            </p>
          </div>
        ) : !user ? (
          <div className="space-y-3">
            <Link
              to="/login"
              className="block w-full bg-indigo-650 hover:bg-indigo-755 text-white text-center py-3.5 rounded-2xl text-sm font-bold transition-all shadow-sm cursor-pointer"
            >
              Log in to Book
            </Link>
            <p className="text-xs text-center text-gray-400">
              Only student accounts can make booking applications.
            </p>
          </div>
        ) : isStudent ? (
          <button
            onClick={onBook}
            disabled={!isAvailable || bookingLoading}
            className="w-full bg-indigo-600 hover:bg-indigo-755 disabled:bg-gray-150 disabled:text-gray-400 text-white py-3.5 rounded-2xl text-sm font-bold transition-all shadow-sm cursor-pointer disabled:cursor-not-allowed"
          >
            {bookingLoading ? "Processing Request..." : "Book Now"}
          </button>
        ) : (
          <div className="bg-gray-50 border border-gray-250 rounded-2xl p-4 text-center">
            <p className="text-xs font-semibold text-gray-505">
              Only Student accounts can request bookings.
            </p>
          </div>
        )}
      </div>

      <div className="text-[11px] text-gray-400 leading-normal text-center bg-gray-50/50 p-3 rounded-xl border border-gray-150">
        You won't be charged yet. The property owner reviews and accepts bookings manually.
      </div>
    </div>
  );
}

export default BookingCard;
