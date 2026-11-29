"use client";

import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useMediaQuery } from "usehooks-ts";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig, type NavGroup } from "@/config/site";
import { isActiveInGroup, isActivePath, NavLink } from "@/components/layout/nav-link";

type MobileNavProps = {
  // 헤더 메뉴 아래에 함께 보여 줄 사이드바 메뉴 그룹
  groups: NavGroup[];
};

// lg(1024px) 미만에서 쓰는 메뉴. 헤더 메뉴와 사이드바 메뉴를 함께 보여 준다.
export function MobileNav({ groups }: MobileNavProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  // 데스크톱으로 넓어지면 시트를 닫힌 상태로 취급한다(effect 없이 파생 값으로 처리).
  const isDesktop = useMediaQuery("(min-width: 1024px)", { initializeWithValue: false });
  const closeMenu = () => setIsOpen(false);

  return (
    <Sheet open={isOpen && !isDesktop} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="메뉴 열기">
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 overflow-y-auto">
        <SheetHeader>
          <SheetTitle>{siteConfig.name}</SheetTitle>
        </SheetHeader>
        <nav aria-label="모바일 메뉴" className="space-y-6 px-4 pb-6">
          <div className="space-y-1">
            {siteConfig.navItems.map((item) => (
              <NavLink
                key={item.href}
                item={item}
                isActive={isActivePath(pathname, item.href)}
                onNavigate={closeMenu}
                className="w-full"
              />
            ))}
          </div>
          {groups.map((group) => (
            <div key={group.label} className="space-y-1">
              <p className="px-3 text-xs font-medium text-muted-foreground">{group.label}</p>
              {group.items.map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  isActive={isActiveInGroup(pathname, item.href, group.items)}
                  onNavigate={closeMenu}
                  className="w-full"
                />
              ))}
            </div>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
