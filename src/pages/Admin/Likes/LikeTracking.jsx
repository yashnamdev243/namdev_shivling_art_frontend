import { useCallback, useMemo, useState } from "react";
import {
  DeleteOutlined,
  ExclamationCircleFilled,
  LikeOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Avatar, Button, Modal, Tag, Tooltip } from "antd";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import AdminDataTable from "../../../components/admin/AdminDataTable";
import adminTrackingService from "../../../services/adminTrackingService";
import { getFileUrl, PLACEHOLDER_IMAGE } from "../../../utils/fileUrl";

const PAGE_SIZE = 20;

export default function LikeTracking() {
  const [page, setPage] = useState(1);
  const [deletingId, setDeletingId] = useState(null);
  const queryClient = useQueryClient();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["admin-likes", page],
    queryFn: ({ signal }) =>
      adminTrackingService.likes({ page, limit: PAGE_SIZE }, { signal }),
    placeholderData: (prev) => prev,
  });

  const rows = Array.isArray(data?.likes) ? data.likes : [];
  const total = typeof data?.total === "number" ? data.total : rows.length;

  const deleteMutation = useMutation({
    mutationFn: (id) => adminTrackingService.deleteLike(id),
    onMutate: (id) => setDeletingId(id),
    onSuccess: (res, id) => {
      toast.success(res?.message || "Like deleted successfully");

      // Immediately remove the deleted row from the current page cache.
      queryClient.setQueryData(["admin-likes", page], (prev) => {
        if (!prev || !Array.isArray(prev.likes)) return prev;
        const nextLikes = prev.likes.filter((item) => item.id !== id);
        return {
          ...prev,
          likes: nextLikes,
          total: Math.max(0, Number(prev.total ?? nextLikes.length) - 1),
        };
      });

      queryClient.invalidateQueries({ queryKey: ["admin-likes"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
      if (res?.productId) {
        queryClient.invalidateQueries({
          queryKey: ["product-likes", String(res.productId)],
        });
      }
    },
    onError: (err) => {
      toast.error(err?.message || "Unable to delete like.");
    },
    onSettled: () => setDeletingId(null),
  });

  const confirmDelete = useCallback(
    (record) => {
      if (deletingId !== null) return;
      const customerName = record.user?.name || "Unknown customer";
      const customerEmail = record.user?.email || "";
      const productName = record.product?.name || "Unknown product";

      Modal.confirm({
        title: "Delete this like?",
        icon: <ExclamationCircleFilled className="!text-red-500" />,
        centered: true,
        okText: "Delete",
        okType: "danger",
        cancelText: "Cancel",
        content: (
          <div className="mt-2 space-y-1.5 text-sm text-[#4A453D]">
            <p>
              <strong>Customer:</strong> {customerName}
              {customerEmail ? ` (${customerEmail})` : ""}
            </p>
            <p>
              <strong>Product:</strong> {productName}
            </p>
            <p className="pt-1 text-xs text-[#8A8377]">
              Only this like record will be removed. The customer and product
              will not be affected.
            </p>
          </div>
        ),
        onOk: () => deleteMutation.mutateAsync(record.id),
      });
    },
    [deletingId, deleteMutation],
  );

  const columns = useMemo(
    () => [
      {
        title: "Customer",
        key: "customer",
        width: 240,
        render: (_, r) => (
          <div className="flex min-w-0 items-center gap-3">
            <Avatar
              src={r.user?.avatar ? getFileUrl(r.user.avatar) : undefined}
              icon={<UserOutlined />}
              className="shrink-0"
            />
            <div className="min-w-0">
              <p className="truncate font-semibold text-[#1C1A17]">
                {r.user?.name || "Unknown"}
              </p>
              <p className="truncate text-xs text-[#8A8377]">
                {r.user?.email || "-"}
              </p>
            </div>
          </div>
        ),
      },
      {
        title: "Product",
        key: "product",
        width: 240,
        render: (_, r) => (
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={r.product?.image ? getFileUrl(r.product.image) : PLACEHOLDER_IMAGE}
              alt={r.product?.name || "Product"}
              loading="lazy"
              decoding="async"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = PLACEHOLDER_IMAGE;
              }}
              className="h-10 w-10 shrink-0 rounded-lg border border-[#1C1A17]/[0.08] bg-[#F7F2E7] object-cover"
            />
            <span className="min-w-0 break-words font-medium text-[#1C1A17]">
              {r.product?.name || "-"}
            </span>
          </div>
        ),
      },
      {
        title: "Action",
        key: "action",
        width: 100,
        render: () => (
          <Tag className="!border-[#B06A7A]/25 !bg-[#B06A7A]/[0.08] !text-[#8C4A58]">
            Liked
          </Tag>
        ),
      },
      {
        title: "Date & Time",
        dataIndex: "createdAt",
        width: 170,
        render: (v) => (
          <span className="whitespace-nowrap text-xs text-[#6B6459]">
            {v
              ? new Date(v).toLocaleString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "-"}
          </span>
        ),
      },
      {
        title: "Actions",
        key: "actions",
        width: 90,
        align: "center",
        render: (_, r) => (
          <Tooltip title="Delete Like">
            <Button
              danger
              type="text"
              size="small"
              icon={<DeleteOutlined />}
              loading={deletingId === r.id}
              disabled={deletingId !== null && deletingId !== r.id}
              aria-label={`Delete like by ${r.user?.name || "customer"}`}
              onClick={() => confirmDelete(r)}
              className="!rounded-lg"
            />
          </Tooltip>
        ),
      },
    ],
    [confirmDelete, deletingId],
  );

  return (
    <AdminDataTable
      title="Like Tracking"
      icon={<LikeOutlined />}
      subtitle="Every product customers have liked, most recent first."
      columns={columns}
      dataSource={rows}
      loading={isLoading}
      isError={isError}
      onRetry={refetch}
      rowKey="id"
      emptyText="No likes yet."
      scrollX={760}
      pagination={{
        current: page,
        pageSize: PAGE_SIZE,
        total,
        showSizeChanger: false,
        onChange: (nextPage) => setPage(nextPage),
      }}
    />
  );
}
