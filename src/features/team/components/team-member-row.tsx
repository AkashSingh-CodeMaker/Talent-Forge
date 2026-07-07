"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatRelativeTime, getInitials } from "@/lib/format";
import type { TeamMember } from "@/types";

const roleLabels: Record<TeamMember["role"], string> = {
  owner: "Owner",
  admin: "Admin",
  hiring_manager: "Hiring Manager",
  finance: "Finance",
  member: "Member",
};

const statusVariant: Record<
  TeamMember["status"],
  "success" | "warning" | "secondary"
> = {
  active: "success",
  invited: "warning",
  inactive: "secondary",
};

interface TeamMemberRowProps {
  member: TeamMember;
  index?: number;
}

export function TeamMemberRow({ member, index = 0 }: TeamMemberRowProps) {
  const fullName = `${member.firstName} ${member.lastName}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      className="glass-card flex items-center gap-4 p-5"
    >
      <Avatar className="h-11 w-11 ring-2 ring-border-subtle">
        <AvatarImage src={member.avatar} alt={fullName} />
        <AvatarFallback>{getInitials(fullName)}</AvatarFallback>
      </Avatar>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="truncate text-heading-sm">{fullName}</h3>
          <Badge variant={statusVariant[member.status]} className="capitalize">
            {member.status}
          </Badge>
        </div>
        <p className="truncate text-body-sm text-muted-foreground">
          {member.email}
        </p>
        <p className="text-body-xs text-muted-foreground">
          {member.department} · Joined{" "}
          {new Date(member.joinedAt).toLocaleDateString("en-US", {
            month: "short",
            year: "numeric",
          })}
        </p>
      </div>

      <div className="hidden text-right sm:block">
        <Badge variant="secondary">{roleLabels[member.role]}</Badge>
        <p className="mt-1 text-caption text-muted-foreground">
          Active {formatRelativeTime(member.lastActiveAt)}
        </p>
      </div>
    </motion.div>
  );
}
