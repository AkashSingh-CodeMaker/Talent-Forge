"use client";

import { useState } from "react";
import {
  SearchInput,
  UserAvatar,
  DataTable,
  type DataTableColumn,
} from "@/components/shared";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  AdminFilters,
  AdminModuleShell,
} from "@/features/admin/components/admin-module-shell";
import { useAdminUsers } from "@/hooks/use-admin-api";
import { useDebounce } from "@/hooks/use-mounted";
import { formatCurrency, formatRelativeTime } from "@/lib/format";
import type { AdminUserRecord } from "@/types";

const userColumns: DataTableColumn<AdminUserRecord>[] = [
  {
    key: "user",
    header: "User",
    cell: (user) => (
      <div className="flex items-center gap-3">
        <UserAvatar
          name={`${user.firstName} ${user.lastName}`}
          src={user.avatar}
          size="sm"
        />
        <div>
          <p className="font-medium">
            {user.firstName} {user.lastName}
          </p>
          <p className="text-caption text-muted-foreground">{user.email}</p>
        </div>
      </div>
    ),
  },
  {
    key: "role",
    header: "Role",
    cell: (user) => <span className="capitalize">{user.role}</span>,
  },
  {
    key: "status",
    header: "Status",
    cell: (user) => <StatusBadge status={user.status} />,
  },
  {
    key: "country",
    header: "Country",
    hideBelow: "md",
    cell: (user) => user.country,
  },
  {
    key: "volume",
    header: "Volume",
    hideBelow: "lg",
    cell: (user) => formatCurrency(user.totalVolume),
  },
  {
    key: "lastActive",
    header: "Last Active",
    hideBelow: "sm",
    cell: (user) => formatRelativeTime(user.lastActiveAt),
  },
  {
    key: "logins",
    header: "Logins",
    headerClassName: "text-right",
    className: "text-right tabular-nums",
    cell: (user) => user.loginCount,
  },
];

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");
  const debouncedSearch = useDebounce(search);
  const { data, isLoading, isError, refetch } = useAdminUsers({
    query: debouncedSearch || undefined,
    role: role !== "all" ? (role as "admin" | "company" | "freelancer") : undefined,
    status: status !== "all" ? status : undefined,
    limit: 50,
  });

  return (
    <AdminModuleShell
      title="Users"
      description="Manage platform users, roles, and account status"
    >
      <AdminFilters
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search users…"
        filters={[
          {
            value: role,
            onChange: setRole,
            options: [
              { value: "all", label: "All roles" },
              { value: "freelancer", label: "Freelancer" },
              { value: "company", label: "Company" },
              { value: "admin", label: "Admin" },
            ],
          },
          {
            value: status,
            onChange: setStatus,
            options: [
              { value: "all", label: "All statuses" },
              { value: "active", label: "Active" },
              { value: "pending", label: "Pending" },
              { value: "suspended", label: "Suspended" },
              { value: "banned", label: "Banned" },
            ],
          },
        ]}
      />
      {isError ? (
        <div className="py-8 text-center text-sm text-destructive">
          Failed to load users.{" "}
          <button
            type="button"
            className="underline underline-offset-2"
            onClick={() => refetch()}
          >
            Retry
          </button>
        </div>
      ) : (
        <DataTable
          columns={userColumns}
          data={data?.data ?? []}
          getRowKey={(user) => user.id}
          isLoading={isLoading}
          emptyTitle="No users match your filters"
          emptyDescription="Try adjusting search or filter criteria."
        />
      )}
    </AdminModuleShell>
  );
}
