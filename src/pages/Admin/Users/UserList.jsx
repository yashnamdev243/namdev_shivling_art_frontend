// import { useMemo, useState } from "react";
// import { Avatar, Tag } from "antd";
// import { UserOutlined } from "@ant-design/icons";
// import { useQuery } from "@tanstack/react-query";
// import AdminDataTable, { StatusTag } from "../../../components/admin/AdminDataTable";
// import adminUserService from "../../../services/adminUserService";

// export default function UserList() {
//   const [search, setSearch] = useState("");

//   const { data, isLoading } = useQuery({
//     queryKey: ["admin-users", search],
//     queryFn: () => adminUserService.listUsers({ search, limit: 100 }),
//   });

//   const users = data?.users || [];

//   const columns = useMemo(
//     () => [
//       {
//         title: "Customer",
//         key: "customer",
//         render: (_, user) => (
//           <div className="flex items-center gap-3">
//             <Avatar src={user.avatar || undefined} icon={<UserOutlined />} />
//             <div className="min-w-0">
//               <p className="truncate font-semibold text-slate-900">{user.name || "Unknown"}</p>
//               <p className="truncate text-xs text-gray-500">{user.email || "-"}</p>
//             </div>
//           </div>
//         ),
//       },
//       {
//         title: "City",
//         dataIndex: "city",
//         render: (value) => value || "-",
//       },
//       {
//         title: "Status",
//         dataIndex: "status",
//         render: (value) => <StatusTag value={value} />,
//       },
//       {
//         title: "Joined",
//         dataIndex: "createdAt",
//         render: (value) => (value ? new Date(value).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "-"),
//       },
//     ],
//     []
//   );

//   return (
//     <AdminDataTable
//       title="Customers"
//       icon={<UserOutlined />}
//       subtitle="All registered customer accounts."
//       columns={columns}
//       dataSource={users}
//       loading={isLoading}
//       rowKey="id"
//       emptyText="No customers found."
//       searchValue={search}
//       onSearchChange={setSearch}
//       searchPlaceholder="Search by name or email"
//       scrollX={700}
//     />
//   );
// }

import { useCallback, useMemo, useState } from "react";
import { Avatar, Button, Popconfirm, Space, Tooltip } from "antd";
import {
  CheckCircleOutlined,
  LockOutlined,
  StopOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import AdminDataTable, {
  StatusTag,
} from "../../../components/admin/AdminDataTable";
import adminUserService from "../../../services/adminUserService";

export default function UserList() {
  const [search, setSearch] = useState("");
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["admin-users", search],
    queryFn: () => adminUserService.listUsers({ search, limit: 100 }),
  });

  const users = Array.isArray(data?.users) ? data.users : [];
  const statusMutation = useMutation({
    mutationFn: ({ userId, status }) =>
      adminUserService.updateStatus(userId, status),
    onSuccess: () => {
      toast.success("Customer status updated.");
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
    onError: (err) => {
      toast.error(err?.message || "Unable to update customer status.");
    },
  });

  const handleStatusChange = useCallback(
    (user, status) => {
      statusMutation.mutate({ userId: user.id, status });
    },
    [statusMutation],
  );

  const columns = useMemo(
    () => [
      {
        title: "Customer",
        key: "customer",
        render: (_, user) => (
          <div className="flex items-center gap-3">
            <Avatar
              src={user.avatar || undefined}
              icon={<UserOutlined />}
              className="!border !border-[#1C1A17]/[0.08]"
            />
            <div className="min-w-0">
              <p className="truncate font-semibold text-[#1C1A17]">
                {user.name || "Unknown"}
              </p>
              <p className="truncate text-xs text-[#8A8377]">
                {user.email || "-"}
              </p>
            </div>
          </div>
        ),
      },
      {
        title: "City",
        dataIndex: "city",
        render: (value) => (
          <span className="text-[#6B6459]">{value || "-"}</span>
        ),
      },
      {
        title: "Status",
        dataIndex: "status",
        render: (value) => <StatusTag value={value} />,
      },
      {
        title: "Joined",
        dataIndex: "createdAt",
        render: (value) => (
          <span className="text-[#6B6459]">
            {value
              ? new Date(value).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
              : "-"}
          </span>
        ),
      },
      {
        title: "Actions",
        key: "actions",
        width: 180,
        render: (_, user) => {
          const status = user.status?.toLowerCase();
          return (
            <Space size="small">
              {" "}
              {status === "active" ? (
                <>
                  {" "}
                  <Popconfirm
                    title="Disable this user?"
                    description="This user will no longer be able to log in."
                    okText="Disable"
                    cancelText="Cancel"
                    onConfirm={() => handleStatusChange(user, "disabled")}
                  >
                    {" "}
                    <Tooltip title="Disable user">
                      {" "}
                      <Button
                        size="small"
                        icon={<StopOutlined />}
                        danger
                      />{" "}
                    </Tooltip>{" "}
                  </Popconfirm>{" "}
                  <Popconfirm
                    title="Block this user?"
                    description="This account will be blocked and cannot log in."
                    okText="Block"
                    cancelText="Cancel"
                    onConfirm={() => handleStatusChange(user, "blocked")}
                  >
                    {" "}
                    <Tooltip title="Block account">
                      {" "}
                      <Button
                        size="small"
                        danger
                        icon={<LockOutlined />}
                      />{" "}
                    </Tooltip>{" "}
                  </Popconfirm>{" "}
                </>
              ) : (
                <Popconfirm
                  title="Enable this user?"
                  description="This user will be allowed to log in again."
                  okText="Enable"
                  cancelText="Cancel"
                  onConfirm={() => handleStatusChange(user, "active")}
                >
                  {" "}
                  <Tooltip title="Enable user">
                    {" "}
                    <Button
                      size="small"
                      type="primary"
                      icon={<CheckCircleOutlined />}
                    />{" "}
                  </Tooltip>{" "}
                </Popconfirm>
              )}{" "}
            </Space>
          );
        },
      },
    ],
    [handleStatusChange],
  );

  return (
    <AdminDataTable
      title="Customers"
      icon={<UserOutlined />}
      subtitle="All registered customer accounts."
      columns={columns}
      dataSource={users}
      loading={isLoading}
      rowKey="id"
      emptyText="No customers found."
      searchValue={search}
      onSearchChange={setSearch}
      searchPlaceholder="Search by name or email"
      scrollX={700}
    />
  );
}
