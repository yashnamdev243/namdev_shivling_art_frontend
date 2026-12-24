import { useEffect, useState } from "react";
import { Button, Input, Rate, Tag } from "antd";
import { EditOutlined } from "@ant-design/icons";
import toast from "react-hot-toast";

import useAuth from "../../hooks/useAuth";
import LoginRequiredModal from "../auth/LoginRequiredModal";
import ReviewProductInfo from "./ReviewProductInfo";

const { TextArea } = Input;

const STATUS_META = {
  pending: {
    label: "Pending Approval",
    message: "Your review is awaiting approval.",
    tagClass: "!border-[#D4AF6A]/40 !bg-[#A8823C]/[0.08] !text-[#8A6B2E]",
    boxClass: "border-[#D4AF6A]/30 bg-[#FBF7EF] text-[#8A6B2E]",
  },
  approved: {
    label: "Approved",
    message: "Your review has been published.",
    tagClass: "!border-emerald-700/20 !bg-emerald-50 !text-emerald-700",
    boxClass: "border-emerald-700/15 bg-emerald-50/70 text-emerald-800",
  },
  rejected: {
    label: "Rejected",
    message: "Your review was not approved. You can edit and resubmit it.",
    tagClass: "!border-[#9B4444]/25 !bg-[#9B4444]/[0.06] !text-[#9B4444]",
    boxClass: "border-[#9B4444]/20 bg-[#9B4444]/[0.05] text-[#9B4444]",
  },
};

function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function ProductReviewForm({
  product = null,
  myReview = null,
  myReviewLoading = false,
  onSubmit,
  onUpdate,
  submitting = false,
  editing = false,
  onEditingChange,
}) {
  const { isAuthenticated } = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loginOpen, setLoginOpen] = useState(false);

  useEffect(() => {
    if (editing && myReview) {
      setRating(Number(myReview.rating) || 5);
      setComment(myReview.comment || "");
    } else if (!myReview && !editing) {
      setRating(5);
      setComment("");
    }
  }, [editing, myReview]);

  const setEditingState = (next) => onEditingChange?.(next);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    if (!isAuthenticated) {
      setLoginOpen(true);
      return;
    }

    const trimmedComment = comment.trim();
    if (!rating || rating < 1 || rating > 5) {
      toast.error("Please select a rating between 1 and 5.");
      return;
    }
    if (trimmedComment.length < 3) {
      toast.error("Please write at least 3 characters for your review.");
      return;
    }

    try {
      if (editing && myReview?.id) {
        await onUpdate?.(myReview.id, { rating, comment: trimmedComment });
        setEditingState(false);
      } else {
        await onSubmit?.({ rating, comment: trimmedComment });
        setComment("");
        setRating(5);
      }
    } catch {
      // Error toast already shown by hook.
    }
  };

  // Existing review summary ("Your Review") when not in edit mode.
  if (isAuthenticated && myReview && !editing) {
    const meta = STATUS_META[myReview.status] || STATUS_META.pending;
    const isUpdated =
      myReview.updatedAt &&
      myReview.createdAt &&
      new Date(myReview.updatedAt).getTime() -
        new Date(myReview.createdAt).getTime() >
        2000;

    return (
      <div className="rounded-2xl border border-[#1C1A17]/[0.06] bg-white p-5 shadow-[0_4px_20px_rgba(28,26,23,0.04)] sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A8823C]">
              Your Submission
            </span>
            <h3 className="mt-1 text-lg font-semibold text-[#1C1A17]">
              Your Review
            </h3>
          </div>
          <Tag className={`!m-0 ${meta.tagClass}`}>{meta.label}</Tag>
        </div>
        <div className="mt-4">
          <ReviewProductInfo product={product} />
        </div>
        <div className={`mt-4 rounded-xl border px-3.5 py-2.5 text-xs leading-5 ${meta.boxClass}`}>
          {meta.message}
        </div>

        <div className="mt-4 flex items-center gap-2.5">
          <Rate
            disabled
            value={Number(myReview.rating) || 0}
            className="text-base [&_.ant-rate-star-full_svg]:!fill-[#A8823C]"
          />
          <span className="text-xs font-semibold text-[#8A8377]">
            {Number(myReview.rating) || 0}/5
          </span>
        </div>

        <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-[#4A453D]">
          {myReview.comment}
        </p>

        <p className="mt-3 text-xs text-[#8A8377]">
          {isUpdated
            ? `Updated on ${formatDate(myReview.updatedAt)}`
            : `Submitted on ${formatDate(myReview.createdAt)}`}
        </p>

        <Button
          icon={<EditOutlined />}
          onClick={() => setEditingState(true)}
          className="!mt-4 !flex !h-10 !items-center !rounded-xl !border-[#D4AF6A]/50 !font-medium !text-[#1C1A17] hover:!border-[#A8823C] hover:!text-[#A8823C]"
        >
          Edit Review
        </Button>
      </div>
    );
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#1C1A17]/[0.06] bg-white p-5 shadow-[0_4px_20px_rgba(28,26,23,0.04)] sm:p-6"
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A8823C]">
          {editing ? "Edit Submission" : "Your Experience"}
        </span>

        <h3 className="mt-1.5 text-lg font-semibold text-[#1C1A17]">
          {editing ? "Edit Your Review" : "Share Your Experience"}
        </h3>

        <p className="mt-1 text-sm text-[#6B6459]">
          {editing
            ? "Updated reviews are sent back to our team for approval before appearing publicly."
            : "Tell us about your experience with this handcrafted piece."}
        </p>

        {myReviewLoading && (
          <p className="mt-2 text-xs text-[#8A8377]">Checking your review status…</p>
        )}

        <div className="mt-5 rounded-xl border border-[#1C1A17]/[0.06] bg-[#FBF7EF] p-4">
          <p className="mb-2 text-sm font-medium text-[#4A453D]">Your Rating</p>
          <div className="flex flex-wrap items-center gap-3">
            <Rate
              value={rating}
              onChange={(val) => setRating(val || 1)}
              disabled={submitting}
              className="text-xl sm:text-lg [&_.ant-rate-star-full_svg]:!fill-[#A8823C] [&_.ant-rate-star-zero_svg]:!fill-[#1C1A17]/10"
            />
            <span className="text-xs font-semibold text-[#8A8377]">
              {rating}/5
            </span>
          </div>
        </div>

        <div className="mt-5">
          <TextArea
            rows={4}
            value={comment}
            disabled={submitting}
            onChange={(event) => setComment(event.target.value)}
            placeholder="Share your experience with this product..."
            maxLength={1000}
            showCount
            className="!rounded-xl !border-[#1C1A17]/10 !bg-[#FBF7EF] !p-3.5 focus-within:!border-[#A8823C]/50 focus-within:!shadow-[0_0_0_3px_rgba(168,130,60,0.1)]"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <Button
            htmlType="submit"
            loading={submitting}
            disabled={submitting}
            className="!flex !h-11 !items-center !rounded-xl !border-0 !bg-[#1C1A17] !px-5 !font-medium !text-[#D4AF6A] !shadow-none transition-all duration-200 hover:!-translate-y-0.5 hover:!bg-[#2A2620]"
          >
            {editing ? "Update Review" : "Submit Review"}
          </Button>

          {editing && (
            <Button
              type="default"
              disabled={submitting}
              onClick={() => setEditingState(false)}
              className="!h-11 !rounded-xl !border-[#1C1A17]/15 !px-5"
            >
              Cancel
            </Button>
          )}
        </div>
      </form>

      {loginOpen && (
        <LoginRequiredModal
          open={loginOpen}
          onClose={() => setLoginOpen(false)}
          title="Login to write a review"
          description="Please login before submitting a review. This helps us keep reviews authentic and connected to real customers."
        />
      )}
    </>
  );
}
