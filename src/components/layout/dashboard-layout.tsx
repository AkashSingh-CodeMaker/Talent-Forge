"use client";

import { AppShell, ContentArea, HeaderShell, SidebarShell } from "@/components/design-system";
import { Header, MobileNav } from "./header";
import { Sidebar } from "./sidebar";
import { useUIStore } from "@/stores/ui-store";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { sidebarCollapsed } = useUIStore();

  return (
    <AppShell>
      <div className="flex min-h-screen">
        <SidebarShell collapsed={sidebarCollapsed}>
          <Sidebar />
        </SidebarShell>
        <MobileNav />
        <div className="flex flex-1 flex-col">
          <HeaderShell>
            <Header />
          </HeaderShell>
          <ContentArea>{children}</ContentArea>
        </div>
      </div>
    </AppShell>
  );
}
