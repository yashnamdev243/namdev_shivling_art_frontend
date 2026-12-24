import { useCallback, useMemo, useState } from "react";
import {
  Avatar,
  Button,
  DatePicker,
  Dropdown,
  Modal,
  Rate,
  Select,
  Space,
  Tag,
  Tooltip,
  message,
} from "antd";
import {
  CheckOutlined,
  CloseOutlined,
  DeleteOutlined,
  ExclamationCircleFilled,
  EyeOutlined,
  MessageOutlined,
  MoreOutlined,
  StarFilled,
  StarOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import AdminDataTable from "../../../components/admin/AdminDataTable";
import adminReviewService from "../../../services/adminReviewService";
import { useDebounce } from "../../../hooks/useDebounce";
import { getFileUrl, PLACEHOLDER_IMAGE } from "../../../utils/fileUrl";

const { RangePicker } = DatePicker;
const PAGE_SIZE = 20;

const STATUS_STYLE = {
  approved: "!border-emerald-700/20 !bg-emerald-50 !text-emerald-700",
  rejected: "!border-[#9B4444]/20 !bg-[#9B4444]/[0.06] !text-[#9B4444]",
  pending: "!border-[#D4AF6A]/30 !bg-[#A8823C]/[0.08] !text-[#8A6B2E]",
};

function formatDateTime(value) {
  if (!value) return "—";
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function ReviewList() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [rating, setRating] = useState("");
  const [featured, setFeatured] = useState("");
  const [dateRange, setDateRange] = useState(null);
  const [page, setPage] = useState(1);
  const [activeAction, setActiveAction] = useState(null); // { id, type }
  const [viewingReview, setViewingReview] = useState(null);

  const debouncedSearch = useDebounce(search, 350);
  const queryClient = useQueryClient();

  const queryParams = useMemo(
    () => ({
      page,
      limit: PAGE_SIZE,
      search: debouncedSearch || undefined,
      status: status || undefined,
      rating: rating || undefined,
      featured: featured || undefined,
      startDate: dateRange?.[0]?.format("YYYY-MM-DD") || undefined,
      endDate: dateRange?.[1]?.format("YYYY-MM-DD") || undefined,
    }),
    [page, debouncedSearch, status, rating, featured, dateRange],
  );

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["admin-reviews", queryParams],
    queryFn: ({ signal }) => adminReviewService.list(queryParams, { signal }),
    placeholderData: (prev) => prev,
  });

  const reviews = Array.isArray(data?.reviews) ? data.reviews : [];
  const total = typeof data?.total === "number" ? data.total : reviews.length;

  const invalidate = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ["admin-reviews"] });
    queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    queryClient.invalidateQueries({ queryKey: ["public-testimonials"] });
  }, [queryClient]);

  const statusMutation = useMutation({
    mutationFn: ({ id, nextStatus }) =>
      adminReviewService.updateStatus(id, nextStatus),
    onMutate: ({ id, nextStatus }) => setActiveAction({ id, type: nextStatus }),
    onSuccess: (res) => {
      message.success(res?.message || "Review status updated.");
      invalidate();
      if (viewingReview && res?.review && viewingReview.id === res.review.id) {
        setViewingReview(res.review);
      }
    },
    onError: (e) => message.error(e?.message || "Unable to update review."),
    onSettled: () => setActiveAction(null),
  });

  const featureMutation = useMutation({
    mutationFn: ({ id, is_featured }) =>
      adminReviewService.feature(id, is_featured),
    onMutate: ({ id }) => setActiveAction({ id, type: "feature" }),
    onSuccess: (res) => {
      message.success(res?.message || "Featured status updated.");
      invalidate();
      if (viewingReview && res?.review && viewingReview.id === res.review.id) {
        setViewingReview(res.review);
      }
    },
    onError: (e) => message.error(e?.message || "Unable to update featured status."),
    onSettled: () => setActiveAction(null),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => adminReviewService.remove(id),
    onMutate: (id) => setActiveAction({ id, type: "delete" }),
    onSuccess: (res, id) => {
      message.success(res?.message || "Review deleted.");
      if (viewingReview?.id === id) setViewingReview(null);
      invalidate();
    },
    onError: (e) => message.error(e?.message || "Unable to delete review."),
    onSettled: () => setActiveAction(null),
  });

  const confirmDelete = useCallback(
    (review) => {
      const id = review.id || review._id;
      Modal.confirm({
        title: "Delete this review?",
        icon: <ExclamationCircleFilled className="!text-red-500" />,
        centered: true,
        content: (
          <div className="mt-2 space-y-1 text-sm text-[#4A453D]">
            <p>
              <strong>Customer:</strong> {review.user?.name || "Customer"}
            </p>
            <p>
              <strong>Product:</strong> {review.product?.name || "—"}
            </p>
            <p className="pt-1 text-xs text-[#8A8377]">
              This action cannot be undone.
            </p>
          </div>
        ),
        okText: "Delete",
        okType: "danger",
        cancelText: "Cancel",
        onOk: () => deleteMutation.mutateAsync(id),
      });
    },
    [deleteMutation],
  );

  const clearFilters = () => {
    setSearch("");
    setStatus("");
    setRating("");
    setFeatured("");
    setDateRange(null);
    setPage(1);
  };

  const hasFilters = Boolean(search || status || rating || featured || dateRange);

  const columns = useMemo(
    () => [
      {
        title: "Customer",
        key: "customer",
        width: 220,
        render: (_, r) => (
          <div className="flex min-w-0 items-center gap-3">
            <Avatar
              src={r.user?.avatar ? getFileUrl(r.user.avatar) : undefined}
              icon={<UserOutlined />}
              className="shrink-0"
            />
            <div className="min-w-0">
              <p className="truncate font-semibold text-[#1C1A17]">
                {r.user?.name || "Customer"}
              </p>
              <p className="truncate text-xs text-[#8A8377]">
                {r.user?.email || "—"}
              </p>
            </div>
          </div>
        ),
      },
      {
        title: "Product",
        key: "product",
        width: 210,
        render: (_, r) => (
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={r.product?.image ? getFileUrl(r.product.image) : PLACEHOLDER_IMAGE}
              alt={r.product?.name || "Product"}
              loading="lazy"
              decoding="async"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = PLACEHOLDER_IMAGE;
              }}
              className="h-9 w-9 shrink-0 rounded-lg border border-[#1C1A17]/[0.08] bg-[#F7F2E7] object-cover"
            />
            <span className="min-w-0 break-words text-sm font-medium text-[#1C1A17]">
              {r.product?.name || "—"}
            </span>
          </div>
        ),
      },
      {
        title: "Rating",
        dataIndex: "rating",
        width: 140,
        render: (v) => (
          <Rate
            disabled
            value={Number(v)}
            className="!whitespace-nowrap !text-xs [&_.ant-rate-star-full_svg]:!fill-[#A8823C]"
          />
        ),
      },
      {
        title: "Comment",
        dataIndex: "comment",
        width: 230,
        render: (v) => (
          <div className="line-clamp-2 max-w-[220px] break-words text-sm text-[#4A453D]" title={v}>
            {v || "—"}
          </div>
        ),
      },
      {
        title: "Status",
        key: "status",
        width: 130,
        render: (_, r) => (
          <div className="flex flex-col items-start gap-1">
            <Tag
              className={`!m-0 capitalize ${
                STATUS_STYLE[r.status] || "!border-[#1C1A17]/10 !bg-[#F5F1E8] !text-[#6B6459]"
              }`}
            >
              {r.status}
            </Tag>
            {r.is_featured && (
              <Tag className="!m-0 !inline-flex !items-center !gap-1 !border-[#D4AF6A]/40 !bg-[#D4AF6A]/15 !text-[11px] !text-[#8A6B2E]">
                <StarFilled /> Featured
              </Tag>
            )}
          </div>
        ),
      },
      {
        title: "Dates",
        key: "dates",
        width: 170,
        render: (_, r) => (
          <div className="space-y-0.5 text-xs text-[#6B6459]">
            <p className="whitespace-nowrap">
              <span className="text-[#8A8377]">Created:</span>{" "}
              {formatDateTime(r.createdAt)}
            </p>
            <p className="whitespace-nowrap">
              <span className="text-[#8A8377]">Updated:</span>{" "}
              {formatDateTime(r.updatedAt)}
            </p>
          </div>
        ),
      },
      {
        title: "Actions",
        key: "actions",
        width: 148,
        align: "right",
        render: (_, review) => {
          const id = review.id || review._id;
          const isRowBusy = activeAction?.id === id;

          const menuItems = [
            {
              key: "view",
              label: "View Full Review",
              icon: <EyeOutlined />,
              onClick: () => setViewingReview(review),
            },
            ...(review.status !== "approved"
              ? [
                  {
                    key: "approve",
                    label: "Approve Review",
                    icon: <CheckOutlined className="text-emerald-600" />,
                    disabled: isRowBusy,
                    onClick: () => statusMutation.mutate({ id, nextStatus: "approved" }),
                  },
                ]
              : []),
            ...(review.status !== "rejected"
              ? [
                  {
                    key: "reject",
                    label: "Reject Review",
                    icon: <CloseOutlined className="text-red-500" />,
                    disabled: isRowBusy,
                    onClick: () => statusMutation.mutate({ id, nextStatus: "rejected" }),
                  },
                ]
              : []),
            ...(review.status === "approved"
              ? [
                  {
                    key: "feature",
                    label: review.is_featured
                      ? "Remove from Featured"
                      : "Feature Review",
                    icon: review.is_featured ? (
                      <StarFilled className="text-[#A8823C]" />
                    ) : (
                      <StarOutlined className="text-[#A8823C]" />
                    ),
                    disabled: isRowBusy,
                    onClick: () =>
                      featureMutation.mutate({
                        id,
                        is_featured: !review.is_featured,
                      }),
                  },
                ]
              : []),
            { type: "divider" },
            {
              key: "delete",
              label: "Delete Review",
              icon: <DeleteOutlined />,
              danger: true,
              disabled: isRowBusy,
              onClick: () => confirmDelete(review),
            },
          ];

          return (
            <Space size={4} className="justify-end">
              <Tooltip title="View full review">
                <Button
                  size="small"
                  type="text"
                  icon={<EyeOutlined />}
                  onClick={() => setViewingReview(review)}
                  aria-label="View review"
                />
              </Tooltip>

              {review.status !== "approved" && (
                <Tooltip title="Approve review">
                  <Button
                    size="small"
                    type="text"
                    icon={<CheckOutlined />}
                    loading={isRowBusy && activeAction.type === "approved"}
                    disabled={isRowBusy}
                    onClick={() => statusMutation.mutate({ id, nextStatus: "approved" })}
                    className="!text-emerald-700 hover:!bg-emerald-50"
                    aria-label="Approve review"
                  />
                </Tooltip>
              )}

              {review.status === "approved" && (
                <Tooltip
                  title={
                    review.is_featured
                      ? "Remove from featured"
                      : "Feature review"
                  }
                >
                  <Button
                    size="small"
                    type="text"
                    icon={review.is_featured ? <StarFilled /> : <StarOutlined />}
                    loading={isRowBusy && activeAction.type === "feature"}
                    disabled={isRowBusy}
                    onClick={() =>
                      featureMutation.mutate({
                        id,
                        is_featured: !review.is_featured,
                      })
                    }
                    className="!text-[#A8823C] hover:!bg-[#A8823C]/10"
                    aria-label={review.is_featured ? "Unfeature review" : "Feature review"}
                  />
                </Tooltip>
              )}

              <Dropdown
                menu={{ items: menuItems }}
                trigger={["click"]}
                placement="bottomRight"
              >
                <Button
                  size="small"
                  type="text"
                  icon={<MoreOutlined />}
                  loading={isRowBusy && activeAction.type === "delete"}
                  aria-label="More review actions"
                />
              </Dropdown>
            </Space>
          );
        },
      },
    ],
    [activeAction, confirmDelete, featureMutation, statusMutation],
  );

  const filtersBar = (
    <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
      <Select
        allowClear
        placeholder="Status"
        value={status || undefined}
        onChange={(v) => {
          setStatus(v || "");
          setPage(1);
        }}
        className="!w-full sm:!w-32"
        options={[
          { value: "pending", label: "Pending" },
          { value: "approved", label: "Approved" },
          { value: "rejected", label: "Rejected" },
        ]}
      />

      <Select
        allowClear
        placeholder="Rating"
        value={rating || undefined}
        onChange={(v) => {
          setRating(v || "");
          setPage(1);
        }}
        className="!w-full sm:!w-28"
        options={[5, 4, 3, 2, 1].map((n) => ({
          value: String(n),
          label: `${n} ★`,
        }))}
      />

      <Select
        allowClear
        placeholder="Featured"
        value={featured || undefined}
        onChange={(v) => {
          setFeatured(v || "");
          setPage(1);
        }}
        className="!w-full sm:!w-32"
        options={[
          { value: "true", label: "Featured" },
          { value: "false", label: "Not Featured" },
        ]}
      />

      <RangePicker
        value={dateRange}
        onChange={(vals) => {
          setDateRange(vals);
          setPage(1);
        }}
        className="!w-full sm:!w-56"
        allowClear
      />

      {hasFilters && (
        <Button size="small" onClick={clearFilters} className="!rounded-lg">
          Reset
        </Button>
      )}
    </div>
  );

  return (
    <>
      <AdminDataTable
        title="Product Reviews"
        icon={<MessageOutlined />}
        subtitle="Approve, reject, feature or remove customer reviews."
        columns={columns}
        dataSource={reviews}
        loading={isLoading}
        isError={isError}
        onRetry={refetch}
        rowKey={(r) => r.id || r._id}
        emptyText="No reviews match your filters."
        searchValue={search}
        onSearchChange={(val) => {
          setSearch(val);
          setPage(1);
        }}
        searchPlaceholder="Search customer, email, or product"
        scrollX={1120}
        extra={filtersBar}
        pagination={{
          current: page,
          pageSize: PAGE_SIZE,
          total,
          showSizeChanger: false,
          onChange: (nextPage) => setPage(nextPage),
        }}
      />

      {/* Full Review Detail Modal */}
      <Modal
        open={Boolean(viewingReview)}
        onCancel={() => setViewingReview(null)}
        title="Review Details"
        width={560}
        centered
        footer={
          viewingReview ? (
            <div className="flex flex-wrap items-center justify-end gap-2">
              {viewingReview.status !== "approved" && (
                <Button
                  icon={<CheckOutlined />}
                  loading={
                    activeAction?.id === viewingReview.id &&
                    activeAction?.type === "approved"
                  }
                  onClick={() =>
                    statusMutation.mutate({
                      id: viewingReview.id,
                      nextStatus: "approved",
                    })
                  }
                  className="!border-emerald-600/30 !text-emerald-700"
                >
                  Approve
                </Button>
              )}
              {viewingReview.status !== "rejected" && (
                <Button
                  danger
                  icon={<CloseOutlined />}
                  loading={
                    activeAction?.id === viewingReview.id &&
                    activeAction?.type === "rejected"
                  }
                  onClick={() =>
                    statusMutation.mutate({
                      id: viewingReview.id,
                      nextStatus: "rejected",
                    })
                  }
                >
                  Reject
                </Button>
              )}
              {viewingReview.status === "approved" && (
                <Button
                  icon={
                    viewingReview.is_featured ? <StarFilled /> : <StarOutlined />
                  }
                  loading={
                    activeAction?.id === viewingReview.id &&
                    activeAction?.type === "feature"
                  }
                  onClick={() =>
                    featureMutation.mutate({
                      id: viewingReview.id,
                      is_featured: !viewingReview.is_featured,
                    })
                  }
                  className="!border-[#D4AF6A]/40 !text-[#A8823C]"
                >
                  {viewingReview.is_featured ? "Unfeature" : "Feature"}
                </Button>
              )}
              <Button
                danger
                type="text"
                icon={<DeleteOutlined />}
                onClick={() => confirmDelete(viewingReview)}
              >
                Delete
              </Button>
            </div>
          ) : null
        }
      >
        {viewingReview && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1C1A17]/[0.06] bg-[#FAF8F3] p-3">
              <div className="flex min-w-0 items-center gap-3">
                <Avatar
                  size={44}
                  src={
                    viewingReview.user?.avatar
                      ? getFileUrl(viewingReview.user.avatar)
                      : undefined
                  }
                  icon={<UserOutlined />}
                />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-[#1C1A17]">
                    {viewingReview.user?.name || "Customer"}
                  </p>
                  <p className="truncate text-xs text-[#8A8377]">
                    {viewingReview.user?.email || "—"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <Tag
                  className={`!m-0 capitalize ${
                    STATUS_STYLE[viewingReview.status] || ""
                  }`}
                >
                  {viewingReview.status}
                </Tag>
                {viewingReview.is_featured && (
                  <Tag className="!m-0 !border-[#D4AF6A]/40 !bg-[#D4AF6A]/15 !text-[#8A6B2E]">
                    Featured
                  </Tag>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <img
                src={
                  viewingReview.product?.image
                    ? getFileUrl(viewingReview.product.image)
                    : PLACEHOLDER_IMAGE
                }
                alt={viewingReview.product?.name || "Product"}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = PLACEHOLDER_IMAGE;
                }}
                className="h-12 w-12 shrink-0 rounded-lg border border-[#1C1A17]/[0.08] object-cover"
              />
              <div className="min-w-0">
                <p className="truncate font-medium text-[#1C1A17]">
                  {viewingReview.product?.name || "—"}
                </p>
                <Rate
                  disabled
                  value={Number(viewingReview.rating)}
                  className="!text-sm [&_.ant-rate-star-full_svg]:!fill-[#A8823C]"
                />
              </div>
            </div>

            <div className="rounded-xl border border-[#1C1A17]/[0.06] bg-white p-4">
              <p className="whitespace-pre-wrap break-words text-sm leading-7 text-[#4A453D]">
                {viewingReview.comment}
              </p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-[#8A8377]">
              <span>Created: {formatDateTime(viewingReview.createdAt)}</span>
              <span>Updated: {formatDateTime(viewingReview.updatedAt)}</span>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
