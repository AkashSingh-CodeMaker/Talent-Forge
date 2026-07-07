"use client";

import { useState } from "react";
import { UsersRound, UserPlus } from "lucide-react";
import {
  PageHeader,
  SearchInput,
  PageLoader,
  EmptyState,
  StatCard,
} from "@/components/shared";
import { TeamMemberRow } from "@/features/team";
import { useTeamMembers, useTeamStats } from "@/hooks/use-api";
import { useDebounce } from "@/hooks/use-mounted";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TEAM_ROLES } from "@/lib/constants";

export default function TeamPage() {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const debouncedSearch = useDebounce(search);
  const { data: stats } = useTeamStats();
  const { data, isLoading } = useTeamMembers({
    query: debouncedSearch || undefined,
    role:
      role !== "all" ? (role as (typeof TEAM_ROLES)[number]) : undefined,
    limit: 20,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Team Members"
        description="Manage your organization's hiring team and permissions"
      >
        <Button size="sm">
          <UserPlus className="mr-2 h-4 w-4" />
          Invite Member
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Team Size" value={stats?.total ?? 0} icon={UsersRound} />
        <StatCard title="Active" value={stats?.active ?? 0} />
        <StatCard title="Pending Invites" value={stats?.invited ?? 0} />
        <StatCard title="Departments" value={stats?.departments ?? 0} />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search by name, email, or department..."
          className="flex-1"
        />
        <Select value={role} onValueChange={setRole}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder="Role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All roles</SelectItem>
            {TEAM_ROLES.map((r) => (
              <SelectItem key={r} value={r} className="capitalize">
                {r.replace("_", " ")}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <PageLoader />
      ) : data?.data.length === 0 ? (
        <EmptyState title="No team members found" icon={UsersRound} />
      ) : (
        <div className="space-y-3">
          {data?.data.map((member, i) => (
            <TeamMemberRow key={member.id} member={member} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
