import { HeartOutlined, UserOutlined } from "@ant-design/icons";
import { Avatar, Tag } from "antd";
import { useQuery } from "@tanstack/react-query";
import AdminDataTable from "../../../components/admin/AdminDataTable";
import adminTrackingService from "../../../services/adminTrackingService";
import { getFileUrl, PLACEHOLDER_IMAGE } from "../../../utils/fileUrl";

export default function WishlistTracking() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["admin-wishlists"],
    queryFn: ({ signal }) =>
      adminTrackingService.wishlists({ limit: 200 }, { signal }),
  });

  const rows = Array.isArray(data?.wishlists) ? data.wishlists : [];

  const columns = [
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
      title: "Price",
      key: "price",
      width: 120,
      render: (_, r) => (
        <span className="whitespace-nowrap font-semibold text-[#1C1A17]">
          ₹
          {Number(r.product?.discount_price || r.product?.price || 0).toLocaleString(
            "en-IN",
          )}
        </span>
      ),
    },
    {
      title: "Status",
      key: "status",
      width: 110,
      render: () => (
        <Tag className="!border-[#9B4444]/20 !bg-[#9B4444]/[0.06] !text-[#9B4444]">
          Wishlisted
        </Tag>
      ),
    },
    {
      title: "Saved On",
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
  ];

  return (
    <AdminDataTable
      title="Wishlist Tracking"
      icon={<HeartOutlined />}
      subtitle="Products customers have saved to their wishlist."
      columns={columns}
      dataSource={rows}
      loading={isLoading}
      isError={isError}
      onRetry={refetch}
      rowKey="id"
      emptyText="No wishlist activity yet."
      scrollX={760}
    />
  );
}
