import { useState } from "react";
import {
  FaCheckCircle,
  FaEdit,
  FaRegStar,
  FaReply,
  FaShieldAlt,
  FaStar,
  FaTrash,
} from "react-icons/fa";
import { ReviewSkeleton } from "./LoadingSkeleton";

const SUB_CATEGORIES = [
  { key: "cleanliness", label: "Cleanliness" },
  { key: "safety", label: "Safety" },
  { key: "location_score", label: "Location" },
  { key: "value_for_money", label: "Value" },
  { key: "communication", label: "Communication" },
];

function StarPicker({ value, onChange, size = "text-lg" }) {
  return (
    <div className={`flex gap-1 ${size} text-amber-500`}>
      {Array.from({ length: 5 }).map((_, idx) => {
        const starVal = idx + 1;
        return (
          <button
            key={idx}
            type="button"
            onClick={() => onChange(starVal)}
            className="hover:scale-110 transition-transform cursor-pointer"
          >
            {starVal <= value ? <FaStar /> : <FaRegStar />}
          </button>
        );
      })}
    </div>
  );
}

function ReviewSection({
  user,
  isOwner,
  reviews,
  ratingBreakdown,
  onSubmitReview,
  onUpdateReview,
  onDeleteReview,
  onReplyReview,
  loading,
}) {
  const [scores, setScores] = useState({
    cleanliness: 5,
    safety: 5,
    location_score: 5,
    value_for_money: 5,
    communication: 5,
  });
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editComment, setEditComment] = useState("");
  const [editScores, setEditScores] = useState(scores);

  const [replyingId, setReplyingId] = useState(null);
  const [replyText, setReplyText] = useState("");

  const computeOverall = (s) => {
    const vals = Object.values(s);
    return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setSubmitting(true);
    try {
      await onSubmitReview({
        ...scores,
        rating: computeOverall(scores),
        comment: comment.trim(),
      });
      setComment("");
      setScores({
        cleanliness: 5,
        safety: 5,
        location_score: 5,
        value_for_money: 5,
        communication: 5,
      });
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = (review) => {
    setEditingId(review.id);
    setEditComment(review.comment);
    setEditScores({
      cleanliness: review.cleanliness || review.rating,
      safety: review.safety || review.rating,
      location_score: review.location_score || review.rating,
      value_for_money: review.value_for_money || review.rating,
      communication: review.communication || review.rating,
    });
  };

  const handleSaveEdit = async (reviewId) => {
    if (!editComment.trim() || !onUpdateReview) return;
    await onUpdateReview(reviewId, {
      ...editScores,
      rating: computeOverall(editScores),
      comment: editComment.trim(),
    });
    setEditingId(null);
  };

  const handleSendReply = async (reviewId) => {
    if (!replyText.trim() || !onReplyReview) return;
    await onReplyReview(reviewId, replyText.trim());
    setReplyingId(null);
    setReplyText("");
  };

  const isStudent = user && user.role === "student";
  const userHasReviewed = reviews.some((r) => r.user === user?.email);
  const totalReviews = ratingBreakdown?.total ?? reviews.length;
  const averageRating = ratingBreakdown?.average ?? 0;

  return (
    <div className="space-y-8 mt-12 pt-8 border-t border-gray-150">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-foreground flex items-center gap-2">
            <FaStar className="text-amber-500 h-5 w-5" />
            <span>{averageRating > 0 ? averageRating : "New"}</span>
          </h2>
          <span className="bg-indigo-50 text-indigo-700 text-sm font-black px-3 py-0.5 rounded-full border border-indigo-100">
            {loading ? "..." : `${totalReviews} ${totalReviews === 1 ? "review" : "reviews"}`}
          </span>
        </div>
      </div>

      {/* Airbnb-style Rating Breakdown */}
      {totalReviews > 0 && ratingBreakdown && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200/80 dark:border-border rounded-3xl p-6">
          <div className="space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-gray-500 mb-2">
              Overall Rating Distribution
            </p>
            {["5", "4", "3", "2", "1"].map((star) => {
              const count = ratingBreakdown.distribution?.[star] || 0;
              const pct = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
              return (
                <div key={star} className="flex items-center gap-3 text-xs font-semibold text-gray-600">
                  <span className="w-6">{star}★</span>
                  <div className="flex-1 h-2 rounded-full bg-gray-200 overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-gray-400">{count}</span>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-3 content-center">
            {SUB_CATEGORIES.map((cat) => (
              <div
                key={cat.key}
                className="bg-white dark:bg-card border border-gray-150 dark:border-border rounded-2xl p-3 flex items-center justify-between"
              >
                <span className="text-xs font-bold text-gray-600 dark:text-slate-300">
                  {cat.label}
                </span>
                <span className="text-sm font-black text-gray-900 dark:text-foreground">
                  {ratingBreakdown.categories?.[cat.key] ?? 0}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Write a Review */}
      {isStudent && !userHasReviewed && !loading && (
        <form
          onSubmit={handleSubmit}
          className="bg-gray-50 dark:bg-slate-900/40 border border-gray-200 dark:border-border p-6 rounded-2xl space-y-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-gray-800 dark:text-foreground text-sm">
              Share your stay review
            </h3>
            <span className="text-xs font-bold text-amber-600">
              Overall: {computeOverall(scores)} / 5 ★
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SUB_CATEGORIES.map((cat) => (
              <div key={cat.key} className="bg-white dark:bg-card p-3 rounded-xl border border-gray-150 dark:border-border">
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1.5">
                  {cat.label}
                </label>
                <StarPicker
                  value={scores[cat.key]}
                  onChange={(val) => setScores((prev) => ({ ...prev, [cat.key]: val }))}
                />
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-gray-500 uppercase">Your Review</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
              rows={3}
              className="w-full rounded-xl border border-gray-300 bg-white dark:bg-card px-4 py-3 text-sm text-gray-900 dark:text-foreground focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="How was cleanliness, safety, food, and the host?"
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
        <p className="text-gray-450 text-sm">
          No reviews added for this listing yet. Be the first to share your thoughts!
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review) => {
            const dateStr = new Date(review.created_at).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "short",
              day: "numeric",
            });
            const isOwnReview = user && user.email === review.user;
            const displayName = review.user_name || review.user?.split("@")[0] || "Student";

            return (
              <div
                key={review.id}
                className="border border-gray-200 dark:border-border p-5 rounded-2xl space-y-3 bg-white dark:bg-card"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-extrabold text-sm text-gray-800 dark:text-foreground">
                        {displayName}
                      </p>
                      {review.is_verified_stay && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">
                          <FaCheckCircle className="h-2.5 w-2.5" />
                          Verified Stay
                        </span>
                      )}
                      {review.user_verified && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 px-2 py-0.5 rounded-full">
                          <FaShieldAlt className="h-2.5 w-2.5" />
                          ID Verified
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-gray-400 font-semibold mt-0.5">{dateStr}</p>
                  </div>
                  <div className="flex items-center gap-1 text-amber-500 text-sm">
                    <FaStar />
                    <span className="font-extrabold">{review.rating}</span>
                  </div>
                </div>

                {editingId === review.id ? (
                  <div className="space-y-3 pt-2">
                    <div className="grid grid-cols-2 gap-2">
                      {SUB_CATEGORIES.map((cat) => (
                        <div key={cat.key} className="text-xs">
                          <span className="block text-[10px] font-bold text-gray-500">{cat.label}</span>
                          <StarPicker
                            size="text-sm"
                            value={editScores[cat.key]}
                            onChange={(val) => setEditScores((p) => ({ ...p, [cat.key]: val }))}
                          />
                        </div>
                      ))}
                    </div>
                    <textarea
                      rows={2}
                      value={editComment}
                      onChange={(e) => setEditComment(e.target.value)}
                      className="w-full rounded-xl border border-gray-300 px-3 py-2 text-xs"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleSaveEdit(review.id)}
                        className="bg-indigo-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="bg-gray-100 text-gray-700 text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-650 dark:text-slate-300 text-sm leading-relaxed">
                    {review.comment}
                  </p>
                )}

                {review.owner_reply && (
                  <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-border rounded-xl p-3 text-xs space-y-1">
                    <p className="font-extrabold text-indigo-700 dark:text-indigo-400">Host Response</p>
                    <p className="text-gray-600 dark:text-slate-300">{review.owner_reply}</p>
                  </div>
                )}

                {isOwner && !review.owner_reply && (
                  <div>
                    {replyingId === review.id ? (
                      <div className="space-y-2 pt-1">
                        <textarea
                          rows={2}
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="Write a public host reply..."
                          className="w-full rounded-xl border border-gray-300 px-3 py-2 text-xs"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleSendReply(review.id)}
                            className="bg-indigo-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                          >
                            Post Reply
                          </button>
                          <button
                            type="button"
                            onClick={() => setReplyingId(null)}
                            className="bg-gray-100 text-gray-700 text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setReplyingId(review.id);
                          setReplyText("");
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
                      >
                        <FaReply className="h-3 w-3" /> Reply as Host
                      </button>
                    )}
                  </div>
                )}

                {isOwnReview && editingId !== review.id && (
                  <div className="flex items-center justify-end gap-2 pt-1">
                    {onUpdateReview && (
                      <button
                        type="button"
                        onClick={() => startEdit(review)}
                        className="text-indigo-600 hover:text-indigo-800 p-1.5 rounded-lg hover:bg-indigo-50 cursor-pointer"
                        title="Edit Review"
                      >
                        <FaEdit className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onDeleteReview(review.id)}
                      className="text-rose-600 hover:text-rose-800 p-1.5 rounded-lg hover:bg-rose-50 cursor-pointer"
                      title="Delete Review"
                    >
                      <FaTrash className="h-3.5 w-3.5" />
                    </button>
                  </div>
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
