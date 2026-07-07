"use client";

import {
  Briefcase,
  CreditCard,
  FileText,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  PanelLeft,
  PanelLeftClose,
  Send,
  Settings,
  Star,
  User,
  UserPlus,
  UsersRound,
  Bell,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useConversations } from "@/hooks/use-api";
import { useNavItems } from "@/hooks/use-nav-items";
import { getInitials } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useAuthStore, useUser } from "@/stores/auth-store";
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

export function Header() {
  const user = useUser();
  const { clearSession } = useAuthStore();
  const { toggleSidebarCollapsed, sidebarCollapsed, setMobileMenuOpen } =
    useUIStore();
  const router = useRouter();
  const { data: conversations } = useConversations();
  const unreadCount =
    conversations?.data.reduce((sum, c) => sum + c.unreadCount, 0) ?? 0;

  const handleLogout = () => {
    clearSession();
    router.push("/login");
  };

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={() => setMobileMenuOpen(true)}
      >
        <Menu className="h-5 w-5" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="hidden lg:flex"
        onClick={toggleSidebarCollapsed}
      >
        {sidebarCollapsed ? (
          <PanelLeft className="h-5 w-5" />
        ) : (
          <PanelLeftClose className="h-5 w-5" />
        )}
      </Button>

      <div className="flex-1" />

      <Link href="/messages">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full p-0 text-[10px]"
            >
              {unreadCount}
            </Badge>
          )}
        </Button>
      </Link>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-9 w-9 rounded-full">
            <Avatar className="h-9 w-9 ring-2 ring-border-subtle">
              <AvatarImage src={user?.avatar} alt={user?.firstName} />
              <AvatarFallback>
                {user ? getInitials(`${user.firstName} ${user.lastName}`) : "?"}
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="glass w-56" align="end">
          <DropdownMenuLabel>
            <div className="flex flex-col space-y-1">
              <p className="text-body-sm font-medium">
                {user ? `${user.firstName} ${user.lastName}` : "Guest"}
              </p>
              <p className="text-body-xs text-muted-foreground">{user?.email}</p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/settings">Settings</Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout} className="text-destructive">
            <LogOut className="mr-2 h-4 w-4" />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}

export function MobileNav() {
  const pathname = usePathname();
  const { mobileMenuOpen, setMobileMenuOpen } = useUIStore();
  const navItems = useNavItems();

  if (!mobileMenuOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm lg:hidden"
        onClick={() => setMobileMenuOpen(false)}
      />
      <div className="fixed inset-y-0 left-0 z-50 w-sidebar glass-panel lg:hidden">
        <nav className="flex flex-col gap-1 p-4">
          {navItems.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-body-sm font-medium transition-fast",
                  isActive
                    ? "bg-brand-subtle text-foreground"
                    : "text-sidebar-foreground/70"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.title}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
