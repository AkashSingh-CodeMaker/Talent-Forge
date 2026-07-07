"use client";

import { AppShell, ContentArea, HeaderShell, SidebarShell } from "@/components/design-system";
import { AdminSidebar } from "./admin-sidebar";
import { AdminHeader } from "./admin-header";
import { useUIStore } from "@/stores/ui-store";

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { sidebarCollapsed } = useUIStore();

  return (
    <AppShell className="bg-[hsl(220_20%_6%)]">
      <div className="flex min-h-screen">
        <SidebarShell collapsed={sidebarCollapsed} className="border-r border-white/5">
          <AdminSidebar />
        </SidebarShell>
        <div className="flex flex-1 flex-col">
          <HeaderShell className="border-b border-border-subtle bg-surface/80 backdrop-blur-md">
            <AdminHeader />
          </HeaderShell>
          <ContentArea className="bg-[hsl(220_16%_8%)]">{children}</ContentArea>
        </div>
      </div>
    </AppShell>
  );
}
