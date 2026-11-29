import type { ReactNode } from "react";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppTopbar } from "@/components/layout/app-topbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import type { SidebarArea } from "@/config/site";

type AppShellProps = {
  area: SidebarArea;
  children: ReactNode;
};

// 사이드바가 있는 앱 셸. /my/*와 /admin/*가 영역(area)만 바꿔 함께 쓴다.
// 헤더는 전체 폭으로 두고, 그 아래에 사이드바와 본문을 나란히 둔다.
// 푸터는 본문(SidebarInset) 안에 있어서 본문과 같은 중심에 정렬된다.
export function AppShell({ area, children }: AppShellProps) {
  return (
    <>
      <SiteHeader size="full" mobileArea={area} />
      <SidebarProvider className="min-h-[calc(100svh-3.5rem)]">
        <AppSidebar area={area} />
        <SidebarInset>
          <AppTopbar />
          <div className="flex flex-1 flex-col">{children}</div>
          <SiteFooter />
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
