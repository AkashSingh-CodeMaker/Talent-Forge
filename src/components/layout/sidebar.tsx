"use client";

import {
  Briefcase,
  CreditCard,
  FileText,
  LayoutDashboard,
  MessageSquare,
  Moon,
  Send,
  Settings,
  Star,
  Sun,
  User,
  UserPlus,
  UsersRound,
  FolderKanban,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useThemeToggle } from "@/hooks/use-mounted";
import { useNavItems } from "@/hooks/use-nav-items";
import { APP_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/stores/ui-store";

const iconMap = {
  LayoutDashboard,
  User,
  Briefcase,
  Send,
  FileText,
  MessageSquare,
  CreditCard,
  Star,
  Settings,
  FolderKanban,
  UserPlus,
  UsersRound,
};

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed } = useUIStore();
  const { toggleTheme, resolvedTheme, mounted } = useThemeToggle();
  const navItems = useNavItems();

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-header items-center gap-2 border-b border-sidebar-border px-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient elevation-glow-brand">
          <Zap className="h-4 w-4 text-white" />
        </div>
        {!sidebarCollapsed && (
          <span className="text-heading-sm text-sidebar-accent-foreground">
            {APP_NAME}
          </span>
        )}
      </div>

      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-body-sm font-medium transition-fast",
                  isActive
                    ? "bg-brand-subtle text-foreground border border-border-subtle"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4 shrink-0",
                    isActive && "text-brand-purple-400"
                  )}
                />
                {!sidebarCollapsed && <span>{item.title}</span>}
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      <div className="border-t border-sidebar-border p-3">
        <Button
          variant="ghost"
          size={sidebarCollapsed ? "icon" : "default"}
          onClick={toggleTheme}
          className={cn("w-full", !sidebarCollapsed && "justify-start gap-3")}
        >
          {mounted && resolvedTheme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
          {!sidebarCollapsed && (
            <span className="text-body-sm">
              {mounted && resolvedTheme === "dark" ? "Light" : "Dark"} mode
            </span>
          )}
        </Button>
      </div>
    </div>
  );
}
