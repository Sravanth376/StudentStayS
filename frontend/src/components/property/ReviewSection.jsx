import { useState } from "react";
import { FaStar, FaRegStar, FaTrash } from "react-icons/fa";
import { ReviewSkeleton } from "./LoadingSkeleton";

function ReviewSection({ propertyId, user, reviews, onSubmitReview, onDeleteReview, loading }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setSubmitting(true);
    try {
      await onSubmitReview({ rating, comment });
      setComment("");
      setRating(5);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const isStudent = user && user.role === "student";
  const userHasReviewed = reviews.some((r) => r.user === user?.email);

  return (
    <div className="space-y-8 mt-12 pt-8 border-t border-gray-150">
      <div className="flex items-center gap-2">
        <h2 className="text-2xl font-bold text-gray-905">Reviews</h2>
        <span className="bg-indigo-50 text-indigo-700 text-sm font-black px-2.5 py-0.5 rounded-full border border-indigo-100">
          {loading ? "..." : reviews.length}
        </span>
      </div>

      {isStudent && !userHasReviewed && !loading && (
        <form onSubmit={handleSubmit} className="bg-gray-50 border border-gray-205 p-6 rounded-2xl space-y-4">
          <h3 className="font-extrabold text-gray-800 text-sm">Write a review</h3>
          <div>
            <label className="block text-xs font-bold text-gray-455 uppercase mb-2">Your Rating</label>
            <div className="flex gap-1.5 text-2xl text-amber-500">
              {Array.from({ length: 5 }).map((_, idx) => {
                const starVal = idx + 1;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setRating(starVal)}
                    className="hover:scale-110 transition-transform cursor-pointer"
                  >
                    {starVal <= rating ? <FaStar /> : <FaRegStar />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-gray-455 uppercase">Feedback Comment</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
              rows={3}
              className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-955 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder-gray-450"
              placeholder="Share details of your stay..."
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            {submitting ? "Submitting..." : "Submit Review"}
          </button>
        </form>
      )}

      {loading ? (
        <ReviewSkeleton />
      ) : reviews.length === 0 ? (
        <p className="text-gray-450 text-sm">No reviews added for this listing yet. Be the first to share your thoughts!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review) => {
            const dateStr = new Date(review.created_at).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "short",
              day: "numeric",
            });
            const isOwnReview = user && user.email === review.user;

            return (
              <div key={review.id} className="border border-gray-150 p-5 rounded-2xl space-y-3 relative bg-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-extrabold text-sm text-gray-800">{review.user.split("@")[0]}</p>
                    <p className="text-[10px] text-gray-400 font-semibold mt-0.5">{dateStr}</p>
                  </div>
                  <div className="flex items-center gap-1 text-amber-500 text-sm">
                    <FaStar />
                    <span className="font-extrabold">{review.rating}</span>
                  </div>
                </div>

                <p className="text-gray-650 text-sm leading-relaxed">{review.comment}</p>

                {isOwnReview && (
                  <button
                    onClick={() => onDeleteReview(review.id)}
                    className="absolute bottom-5 right-5 text-rose-600 hover:text-rose-800 transition-colors p-1.5 rounded-lg hover:bg-rose-50 cursor-pointer"
                    title="Delete Review"
                  >
                    <FaTrash className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ReviewSection;
