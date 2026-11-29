"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { siteConfig } from "@/config/site";

type Crumb = { href: string; label: string; isLinkable: boolean };

// 경로 조각을 메뉴 이름으로 바꾼다. 페이지가 없는 구역(/my 등)은 링크 없이 이름만 보여 주고,
// 메뉴에 없는 조각(동적 라우트의 ID 등)은 경로 그대로 보여 준다. 동적 라벨은 PRD 오픈 이슈 17번.
function buildCrumbs(pathname: string): Crumb[] {
  const allItems = [
    ...siteConfig.navItems,
    ...siteConfig.mySidebarGroups.flatMap((group) => group.items),
    ...siteConfig.adminSidebarGroups.flatMap((group) => group.items),
  ];
  const segments = pathname.split("/").filter((segment) => segment !== "");

  let accumulatedHref = "";
  return segments.map((segment) => {
    accumulatedHref += `/${segment}`;
    const sectionLabel = siteConfig.breadcrumbSections[accumulatedHref];
    if (sectionLabel !== undefined) {
      return { href: accumulatedHref, label: sectionLabel, isLinkable: false };
    }
    const matched = allItems.find((item) => item.href === accumulatedHref);
    return { href: accumulatedHref, label: matched?.label ?? segment, isLinkable: true };
  });
}

// 사이드바 토글(모바일에서는 시트를 연다)과 현재 위치를 보여 주는 상단 바.
export function AppTopbar() {
  const pathname = usePathname();
  const crumbs = buildCrumbs(pathname);

  return (
    <header className="flex h-12 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-4" />
      <Breadcrumb>
        <BreadcrumbList>
          {crumbs.map((crumb, index) => {
            const isLast = index === crumbs.length - 1;
            return (
              <Fragment key={crumb.href}>
                <BreadcrumbItem>
                  {isLast ? (
                    <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                  ) : !crumb.isLinkable ? (
                    <span>{crumb.label}</span>
                  ) : (
                    <BreadcrumbLink asChild>
                      <Link href={crumb.href}>{crumb.label}</Link>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {!isLast && <BreadcrumbSeparator />}
              </Fragment>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </header>
  );
}
