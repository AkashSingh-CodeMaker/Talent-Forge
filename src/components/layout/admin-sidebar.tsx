"use client";

import {
  BadgeCheck,
  BarChart3,
  Building2,
  CreditCard,
  FileBarChart,
  FileText,
  LayoutDashboard,
  Moon,
  Shield,
  ShieldAlert,
  Sun,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useThemeToggle } from "@/hooks/use-mounted";
import { ADMIN_NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/stores/ui-store";

const iconMap = {
  LayoutDashboard,
  Users,
  Building2,
  FileText,
  CreditCard,
  FileBarChart,
  BarChart3,
  ShieldAlert,
  BadgeCheck,
};

export function AdminSidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed } = useUIStore();
  const { toggleTheme, resolvedTheme, mounted } = useThemeToggle();

  return (
    <div className="flex h-full flex-col bg-sidebar">
      <div className="flex h-header items-center gap-2 border-b border-sidebar-border px-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-slate-700 to-slate-900 ring-1 ring-white/10">
          <Shield className="h-4 w-4 text-white" />
        </div>
        {!sidebarCollapsed && (
          <div>
            <span className="text-body-sm font-semibold text-sidebar-accent-foreground">
              TalentForge
            </span>
            <span className="block text-[10px] uppercase tracking-widest text-muted-foreground">
              Admin Console
            </span>
          </div>
        )}
      </div>

      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="flex flex-col gap-0.5">
          {ADMIN_NAV_ITEMS.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-body-sm font-medium transition-fast",
                  isActive
                    ? "bg-white/10 text-white border-l-2 border-l-brand-purple-400 pl-[10px]"
                    : "text-sidebar-foreground/70 hover:bg-white/5 hover:text-sidebar-accent-foreground"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!sidebarCollapsed && <span>{item.title}</span>}
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      <div className="border-t border-sidebar-border p-3 space-y-1">
        <Button
          variant="ghost"
          size={sidebarCollapsed ? "icon" : "default"}
          asChild
          className={cn("w-full text-sidebar-foreground/70", !sidebarCollapsed && "justify-start gap-3")}
        >
          <Link href="/dashboard">
            <Zap className="h-4 w-4" />
            {!sidebarCollapsed && <span className="text-body-sm">Exit Admin</span>}
          </Link>
        </Button>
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
