"use client";

import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/components/shared";
import { useUser } from "@/stores/auth-store";
import { useUIStore } from "@/stores/ui-store";
import { cn } from "@/lib/utils";

export function AdminHeader() {
  const user = useUser();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();

  return (
    <div className="flex h-header items-center justify-between gap-4 px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 lg:hidden"
          onClick={toggleSidebar}
        >
          <span className="sr-only">Toggle sidebar</span>
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </Button>
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search admin…"
            className="h-9 w-64 border-border-subtle bg-background/50 pl-9 lg:w-80"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="relative h-9 w-9">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
        </Button>
        {user && (
          <div className="flex items-center gap-2">
            <UserAvatar
              name={`${user.firstName} ${user.lastName}`}
              src={user.avatar}
              size="sm"
            />
            <div className={cn("hidden md:block", sidebarCollapsed && "md:hidden")}>
              <p className="text-body-xs font-medium">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-caption text-muted-foreground">Administrator</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
