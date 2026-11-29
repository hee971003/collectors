"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActiveInGroup } from "@/components/layout/nav-link";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { getSidebarGroups, type SidebarArea } from "@/config/site";

// 앱 셸의 사이드바. shadcn Sidebar가 모바일 시트, 접기(아이콘 모드), ⌘B 단축키를 처리한다.
// 헤더(h-14) 아래에 붙도록 위치를 조정한다. 메뉴 그룹은 셸(/my, /admin)이 넘긴 영역으로 정한다.
export function AppSidebar({ area }: { area: SidebarArea }) {
  const pathname = usePathname();
  const groups = getSidebarGroups(area);

  return (
    <Sidebar collapsible="icon" className="top-14 h-[calc(100svh-3.5rem)]">
      <SidebarContent>
        {groups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = isActiveInGroup(pathname, item.href, group.items);
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton asChild isActive={isActive} tooltip={item.label}>
                        <Link href={item.href} aria-current={isActive ? "page" : undefined}>
                          <Icon />
                          <span>{item.label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
