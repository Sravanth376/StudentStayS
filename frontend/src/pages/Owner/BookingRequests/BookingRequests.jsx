import { useEffect, useState } from "react";
import {
  getOwnerBookings,
  approveBooking,
  rejectBooking,
} from "@/services/propertyService";
import BookingCard from "@/components/owner/BookingCard";
import EmptyState from "@/components/owner/EmptyState";

const FILTERS = [
  { key: "ALL", label: "All" },
  { key: "PENDING", label: "Pending" },
  { key: "APPROVED", label: "Approved" },
  { key: "REJECTED", label: "Rejected" },
];

function BookingRequests() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [busyId, setBusyId] = useState(null);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getOwnerBookings();
      setBookings(data.results || []);
    } catch (err) {
      setError("Failed to load booking requests. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleApprove = async (id) => {
    setBusyId(id);
    try {
      await approveBooking(id);
      await fetchBookings();
    } catch (err) {
      setError("Could not approve this booking. Please try again.");
    } finally {
      setBusyId(null);
    }
  };

  const handleReject = async (id) => {
    setBusyId(id);
    try {
      await rejectBooking(id);
      await fetchBookings();
    } catch (err) {
      setError("Could not reject this booking. Please try again.");
    } finally {
      setBusyId(null);
    }
  };

  const filteredBookings =
    activeFilter === "ALL"
      ? bookings
      : bookings.filter((b) => b.status === activeFilter);

  const counts = FILTERS.reduce((acc, f) => {
    if (f.key === "ALL") {
      acc[f.key] = bookings.length;
    } else {
      acc[f.key] = bookings.filter((b) => b.status === f.key).length;
    }
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Booking Requests</h1>
        <p className="mt-1 text-sm text-gray-500">
          Review and manage booking requests for your properties.
        </p>
      </div>

      {/* Filter chips */}
      <div className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map((filter) => (
          <button
            key={filter.key}
            onClick={() => setActiveFilter(filter.key)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              activeFilter === filter.key
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {filter.label}
            <span className="ml-1.5 text-xs opacity-70">
              {counts[filter.key] ?? 0}
            </span>
          </button>
        ))}
      </div>

      {error && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-24 animate-pulse rounded-2xl bg-gray-100"
            />
          ))}
        </div>
      ) : filteredBookings.length === 0 ? (
        <EmptyState
          title="No booking requests"
          description="When students book your properties, their requests will appear here."
        />
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onApprove={handleApprove}
              onReject={handleReject}
              busy={busyId === booking.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default BookingRequests;
