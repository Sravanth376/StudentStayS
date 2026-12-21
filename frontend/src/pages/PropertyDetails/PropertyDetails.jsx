import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import {
  getPropertyById,
  bookProperty,
  getMyBookings,
  getPropertyReviews,
  createReview,
  updateReview,
  replyToReview,
  deleteReview,
  addToFavorites,
  removeFromFavorites,
  getFavorites,
  getProperties,
  getBookingContactInfo,
} from "@/services/propertyService";
import ImageGallery from "@/components/property/ImageGallery";
import PropertyInfo from "@/components/property/PropertyInfo";
import BookingCard from "@/components/property/BookingCard";
import ReviewSection from "@/components/property/ReviewSection";
import SimilarProperties from "@/components/property/SimilarProperties";
import AmenitiesSection from "@/components/property/AmenitiesSection";
import MapSection from "@/components/property/MapSection";
import LoadingSkeleton from "@/components/property/LoadingSkeleton";
import EmptyState from "@/components/owner/EmptyState";
import Toast from "@/components/common/Toast";
import { FaHeart, FaRegHeart } from "react-icons/fa";

function PropertyDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Core properties details
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Defer / Background states
  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(true);

  const [similarProperties, setSimilarProperties] = useState([]);
  const [loadingSimilar, setLoadingSimilar] = useState(true);

  const [bookingStatus, setBookingStatus] = useState(null);
  const [isFavorited, setIsFavorited] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  
  // Owner contact details state loaded dynamically after approval
  const [ownerContact, setOwnerContact] = useState(null);

  // Custom Toast notification states
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  const fetchSecondaryData = useCallback(async (detailObj) => {
    // 1. Fetch reviews independently
    const fetchReviews = async () => {
      try {
        const list = await getPropertyReviews(id);
        setReviews(list.results || []);
      } catch (err) {
        console.error("Failed to load reviews:", err);
      }
    };

    // 2. Fetch similar properties independently
    const fetchSimilar = async () => {
      try {
        const matches = await getProperties({
          city: detailObj.city,
          property_type: detailObj.property_type,
        });
        setSimilarProperties((matches.results || []).filter((p) => p.id !== detailObj.id));
      } catch (err) {
        console.error("Failed to load similar listings:", err);
      }
    };

    // 3. Fetch Student bookings & wishlist states concurrently
    const fetchStudentStatus = async () => {
      if (user && user.role === "student") {
        try {
          const [bookingsRes, favsRes] = await Promise.allSettled([
            getMyBookings(),
            getFavorites(),
          ]);

          let bookings = { results: [] };
          let favs = { results: [] };

          if (bookingsRes.status === "fulfilled") {
            bookings = bookingsRes.value;
          } else {
            console.error("Failed to load student bookings:", bookingsRes.reason);
          }

          if (favsRes.status === "fulfilled") {
            favs = favsRes.value;
          } else {
            console.error("Failed to load student favorites:", favsRes.reason);
          }

          const activeBooking = bookings.results?.find((b) => b.property === detailObj.id);
          if (activeBooking) {
            setBookingStatus(activeBooking.status);
            
            // If approved, load host contacts dynamically from secure endpoint
            if (activeBooking.status === "APPROVED") {
              try {
                const contactData = await getBookingContactInfo(activeBooking.id);
                setOwnerContact(contactData);
              } catch (contactErr) {
                console.error("Failed to load booking contact info:", contactErr);
              }
            }
          } else {
            setBookingStatus(null);
          }

          const matchesFav = favs.results?.some((p) => p.id === detailObj.id);
          setIsFavorited(!!matchesFav);
        } catch (err) {
          console.error("Failed to load student status details:", err);
        }
      }
    };

    setLoadingReviews(true);
    setLoadingSimilar(true);

    // Trigger all background promises concurrently via Promise.allSettled()
    Promise.allSettled([
      fetchReviews(),
      fetchSimilar(),
      fetchStudentStatus(),
    ]).finally(() => {
      setLoadingReviews(false);
      setLoadingSimilar(false);
    });
  }, [id, user]);

  const fetchMainProperty = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      
      const detail = await getPropertyById(id);
      setProperty(detail);
      setLoading(false); // Progressive Render: paint main content immediately!

      fetchSecondaryData(detail);
    } catch (err) {
      console.error(err);
      setError("Failed to retrieve property details. Please verify your connection.");
      setLoading(false);
    }
  }, [id, fetchSecondaryData]);

  useEffect(() => {
    fetchMainProperty();
  }, [fetchMainProperty]);

  const handleBook = async (bookingPayload = {}) => {
    if (!user) {
      navigate("/login");
      return;
    }
    setBookingLoading(true);
    try {
      await bookProperty(id, bookingPayload);
      setBookingStatus("PENDING");
      showToast("Booking application submitted successfully!", "success");
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.error || "Failed to submit booking request.", "error");
    } finally {
      setBookingLoading(false);
    }
  };

  const handleToggleFavorite = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      if (isFavorited) {
        await removeFromFavorites(id);
        setIsFavorited(false);
        showToast("Removed from wishlist", "success");
      } else {
        await addToFavorites(id);
        setIsFavorited(true);
        showToast("Saved to wishlist", "success");
      }
    } catch (err) {
      console.error("Favorite toggle failed:", err);
      showToast("Failed to update wishlist.", "error");
    }
  };

  const handleAddReview = async (reviewPayload) => {
    try {
      await createReview(id, reviewPayload);
      const [reviewList, refreshedProperty] = await Promise.all([
        getPropertyReviews(id),
        getPropertyById(id),
      ]);
      setReviews(reviewList.results || []);
      setProperty(refreshedProperty);
      showToast("Review submitted successfully!", "success");
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.error || "Failed to submit review.", "error");
      throw err;
    }
  };

  const handleUpdateReview = async (reviewId, reviewPayload) => {
    try {
      await updateReview(reviewId, reviewPayload);
      const [reviewList, refreshedProperty] = await Promise.all([
        getPropertyReviews(id),
        getPropertyById(id),
      ]);
      setReviews(reviewList.results || []);
      setProperty(refreshedProperty);
      showToast("Review updated!", "success");
    } catch (err) {
      console.error(err);
      showToast("Failed to update review.", "error");
    }
  };

  const handleReplyReview = async (reviewId, replyText) => {
    try {
      const updated = await replyToReview(reviewId, replyText);
      setReviews((prev) => prev.map((r) => (r.id === reviewId ? updated : r)));
      showToast("Host reply posted!", "success");
    } catch (err) {
      console.error(err);
      showToast("Failed to post reply.", "error");
    }
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      await deleteReview(reviewId);
      setReviews((prev) => prev.filter((r) => r.id !== reviewId));
      const refreshedProperty = await getPropertyById(id);
      setProperty(refreshedProperty);
      showToast("Review deleted.", "success");
    } catch (err) {
      console.error(err);
      showToast("Failed to delete review.", "error");
    }
  };

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (error || !property) {
    return (
      <div className="max-w-xl mx-auto py-16 px-6">
        <EmptyState title="Property details unavailable" description={error || "The property profile was not found."}>
          <button
            onClick={fetchMainProperty}
            className="mt-4 bg-indigo-600 hover:bg-indigo-755 text-white px-6 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
          >
            Retry Fetch
          </button>
        </EmptyState>
      </div>
    );
  }

  const isOwner = user && user.id === property.owner;
  
  // Consolidate host visual details by appending secure contact fields if retrieved
  const hostData = {
    ...property,
    owner_email: ownerContact?.owner_email,
    owner_phone: ownerContact?.owner_phone,
  };
  const showContactInfo = isOwner || !!ownerContact;

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* Title Header with Favorite Heart button */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate(-1)}
          className="bg-gray-100 hover:bg-gray-250 text-gray-700 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border border-gray-200"
        >
          &larr; Back
        </button>
        <button
          onClick={handleToggleFavorite}
          className="flex items-center gap-2 border border-gray-300 rounded-xl px-4 py-2 bg-white text-sm font-bold text-gray-750 hover:bg-gray-50 transition-colors shadow-xs cursor-pointer"
        >
          {isFavorited ? (
            <>
              <FaHeart className="text-rose-500" />
              <span>Saved</span>
            </>
          ) : (
            <>
              <FaRegHeart />
              <span>Save</span>
            </>
          )}
        </button>
      </div>

      {/* Hero Gallery */}
      <ImageGallery title={property.title} image={property.image} images={property.images} />

      {/* Layout Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <PropertyInfo property={hostData} showContactInfo={showContactInfo} />
          <AmenitiesSection amenities={property.amenities} />
          <MapSection
            lat={property.latitude}
            lng={property.longitude}
            distance={property.distance}
            walkMinutes={property.walk_minutes}
            bikeMinutes={property.bike_minutes}
          />
        </div>
        <div className="relative">
          <BookingCard
            property={property}
            user={user}
            bookingStatus={bookingStatus}
            onBook={handleBook}
            bookingLoading={bookingLoading}
          />
        </div>
      </div>

      {/* Progressive Render: Review logs container */}
      <ReviewSection
        propertyId={id}
        user={user}
        isOwner={isOwner}
        reviews={reviews}
        ratingBreakdown={property.rating_breakdown}
        onSubmitReview={handleAddReview}
        onUpdateReview={handleUpdateReview}
        onDeleteReview={handleDeleteReview}
        onReplyReview={handleReplyReview}
        loading={loadingReviews}
      />

      {/* Progressive Render: Similar properties carousel */}
      <SimilarProperties properties={similarProperties} loading={loadingSimilar} />

      {/* Custom Toast Notification components */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default PropertyDetails;