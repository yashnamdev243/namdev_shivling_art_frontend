import { Table, Empty, Spin, Card, Tag, Input, Button } from "antd";
import { ReloadOutlined, SearchOutlined } from "@ant-design/icons";

export default function AdminDataTable({
  title,
  icon,
  subtitle,
  columns = [],
  dataSource = [],
  loading = false,
  isError = false,
  onRetry,
  rowKey = "id",
  emptyText = "No records found.",
  extra = null,
  searchValue,
  onSearchChange,
  searchPlaceholder = "Search...",
  pageSize = 10,
  pagination = undefined,
  scrollX,
  actions,
  bare = false,
}) {
  const tablePagination = pagination
    ? {
        responsive: true,
        showTotal: (total, range) => `${range[0]}–${range[1]} of ${total}`,
        ...pagination,
      }
    : {
        pageSize,
        responsive: true,
        showSizeChanger: true,
        pageSizeOptions: ["10", "20", "50", "100"],
        showTotal: (total, range) => `${range[0]}–${range[1]} of ${total}`,
      };

  const body = (
    <>
      <div className="flex flex-col gap-4 border-b border-[#1C1A17]/[0.06] p-4 sm:p-6 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          {icon && (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF6A]/25 bg-[#A8823C]/[0.06] text-base text-[#A8823C] sm:h-11 sm:w-11 sm:text-lg">
              {icon}
            </div>
          )}
          <div className="min-w-0">
            <h2 className="truncate text-lg font-bold text-[#1C1A17] sm:text-xl">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-0.5 text-xs text-[#8A8377] sm:text-sm">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        <div className="flex w-full min-w-0 flex-wrap items-center gap-2.5 xl:w-auto xl:justify-end">
          {onSearchChange && (
            <Input
              allowClear
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              prefix={<SearchOutlined className="text-[#A8823C]/60" />}
              className="!w-full !rounded-xl !border-[#1C1A17]/10 !bg-[#FAF8F3] focus-within:!border-[#A8823C]/50 focus-within:!shadow-[0_0_0_3px_rgba(168,130,60,0.1)] sm:!w-64"
            />
          )}
          {extra}
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
      </div>

      <div className="min-w-0 p-3 sm:p-5">
        {isError ? (
          <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
            <p className="text-sm font-medium text-[#9B4444]">
              Unable to load records right now.
            </p>
            {onRetry && (
              <Button icon={<ReloadOutlined />} onClick={onRetry} className="!rounded-xl">
                Retry
              </Button>
            )}
          </div>
        ) : loading && !dataSource.length ? (
          <div className="flex flex-col items-center justify-center gap-3 py-14">
            <Spin size="large" />
            <p className="text-xs text-[#8A8377]">Loading records…</p>
          </div>
        ) : !dataSource.length ? (
          <div className="py-12">
            <Empty description={emptyText} />
          </div>
        ) : (
          <div className="w-full min-w-0 overflow-x-auto">
            <Table
              rowKey={rowKey}
              columns={columns}
              dataSource={dataSource}
              loading={loading}
              scroll={scrollX ? { x: scrollX } : { x: "max-content" }}
              pagination={tablePagination}
              className="admin-clean-table"
            />
          </div>
        )}
      </div>
    </>
  );

  if (bare) return body;

  return (
    <Card
      className="min-w-0 w-full overflow-hidden !rounded-2xl !border-[#1C1A17]/[0.06] !shadow-[0_4px_20px_rgba(28,26,23,0.04)] sm:!rounded-3xl"
      styles={{ body: { padding: 0 } }}
    >
      {body}
    </Card>
  );
}

export function StatusTag({
  value,
  activeLabel = "Active",
  inactiveLabel = "Inactive",
}) {
  const isActive = value === true || value === "active";
  return (
    <Tag
      className={
        isActive
          ? "!border-emerald-700/20 !bg-emerald-50 !text-emerald-700"
          : "!border-[#1C1A17]/10 !bg-[#F5F1E8] !text-[#6B6459]"
      }
    >
      {isActive ? activeLabel : inactiveLabel}
    </Tag>
  );
}

export function ActionTag({ value }) {
  return (
    <Tag className="!border-[#D4AF6A]/30 !bg-[#A8823C]/[0.08] !text-[#8A6B2E]">
      {value}
    </Tag>
  );
}
