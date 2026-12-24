import { Avatar, Button, Rate, Spin, Tag } from "antd";
import { EditOutlined, StarFilled, UserOutlined } from "@ant-design/icons";
import { getFileUrl } from "../../utils/fileUrl";
import ReviewProductInfo from "./ReviewProductInfo";

export default function ProductReviewList({
  product = null,
  reviews = [],
  stats = null,
  loading = false,
  currentUserId = null,
  onEditOwnReview,
}) {
  const totalCount = stats?.count ?? reviews.length;
  const averageRating = Number(stats?.rating || 0);
  const distribution = stats?.distribution || { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

  if (loading) {
    return (
      <div className="flex justify-center py-14">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Rating Summary Card */}
      <div className="rounded-2xl border border-[#1C1A17]/[0.06] bg-white p-5 shadow-[0_4px_20px_rgba(28,26,23,0.04)] sm:p-6">
        <div className="grid gap-6 sm:grid-cols-[170px_1fr] sm:items-center">
          <div className="flex flex-col items-start sm:items-center sm:border-r sm:border-[#1C1A17]/[0.06] sm:pr-6">
            <span className="text-4xl font-bold leading-none text-[#1C1A17]">
              {totalCount > 0 ? averageRating.toFixed(1) : "0.0"}
            </span>
            <Rate
              disabled
              allowHalf
              value={averageRating}
              className="!mt-2 !text-sm [&_.ant-rate-star-full_svg]:!fill-[#A8823C] [&_.ant-rate-star-half_svg]:!fill-[#A8823C]"
            />
            <span className="mt-1.5 text-xs font-medium text-[#8A8377]">
              {totalCount} {totalCount === 1 ? "approved review" : "approved reviews"}
            </span>
          </div>

          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = Number(distribution[star] || 0);
              const pct = totalCount > 0 ? Math.round((count / totalCount) * 100) : 0;
              return (
                <div key={star} className="flex items-center gap-3 text-xs">
                  <span className="w-8 shrink-0 font-semibold text-[#4A453D]">
                    {star} ★
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#F2EBE0]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#A8823C] to-[#D4AF6A] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-7 shrink-0 text-right text-[#8A8377]">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Empty State */}
      {!reviews.length ? (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-[#D4AF6A]/30 bg-[#FBF7EF] px-6 py-14 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF6A]/25 bg-[#A8823C]/[0.06] text-[#A8823C]">
            <UserOutlined />
          </div>
          <h4 className="mt-4 text-base font-semibold text-[#1C1A17]">
            No approved reviews yet
          </h4>
          <p className="mt-1.5 max-w-xs text-sm text-[#6B6459]">
            Be the first customer to share your experience with this piece.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review, index) => {
            const reviewId =
              review?.id ||
              review?._id ||
              `${review?.user_id || "user"}-${index}`;

            const userName =
              review?.user?.name ||
              review?.user_name ||
              review?.name ||
              "Customer";
            const userCity =
              review?.user?.city || review?.user_city || review?.city || "";
            const avatar = review?.user?.avatar || review?.avatar || undefined;
            const rating = Math.min(5, Math.max(0, Number(review?.rating) || 0));
            const createdAt = review?.createdAt || review?.created_at;
            const isOwner =
              Boolean(currentUserId) &&
              String(review?.user_id) === String(currentUserId);

            return (
              <article
                key={reviewId}
                className="rounded-2xl border border-[#1C1A17]/[0.06] bg-white p-4 transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(28,26,23,0.06)] sm:p-5"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="shrink-0 rounded-full border-2 border-[#D4AF6A]/40 p-0.5">
                    <Avatar
                      size={42}
                      src={avatar ? getFileUrl(avatar) : undefined}
                      icon={<UserOutlined />}
                      className="!bg-[#F7F2E7] !text-[#A8823C]"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="truncate font-semibold text-[#1C1A17]">
                            {userName}
                          </h4>
                          {review?.is_featured && (
                            <Tag className="!m-0 !inline-flex !items-center !gap-1 !border-[#D4AF6A]/40 !bg-[#D4AF6A]/15 !text-[10px] !text-[#8A6B2E]">
                              <StarFilled /> Featured
                            </Tag>
                          )}
                        </div>
                        {userCity && (
                          <p className="text-xs text-[#8A8377]">{userCity}</p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <Rate
                          disabled
                          allowHalf
                          value={rating}
                          className="!text-xs sm:!text-sm [&_.ant-rate-star-full_svg]:!fill-[#A8823C] [&_.ant-rate-star-half_svg]:!fill-[#A8823C]"
                        />
                        <span className="text-xs font-semibold text-[#8A8377]">
                          {rating}/5
                        </span>
                      </div>
                    </div>
                     {/* Reviewed Product Information */}
                    {product && (
                      <div className="mt-3">
                        <ReviewProductInfo product={product} />
                      </div>
                    )}
                    <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7 text-[#4A453D] sm:text-[15px]">
                      {review?.comment || "No comment provided."}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      {createdAt && (
                        <p className="text-xs text-[#8A8377]">
                          Reviewed on{" "}
                          {new Date(createdAt).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </p>
                      )}

                      {isOwner && onEditOwnReview && (
                        <Button
                          size="small"
                          type="text"
                          icon={<EditOutlined />}
                          onClick={onEditOwnReview}
                          className="!px-2 !text-xs !font-medium !text-[#A8823C] hover:!bg-[#A8823C]/10"
                        >
                          Edit Review
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
