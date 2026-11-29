"use client";

import Link from "next/link";
import type { NavItem } from "@/config/site";
import { cn } from "@/lib/utils";

// "/"는 정확히 일치할 때만, 나머지는 하위 경로까지 활성화로 본다.
export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

// 같은 목록 안에 더 구체적인(긴) 경로가 일치하면 그 항목만 활성으로 본다.
// 예: /my/collection/manage에서는 "수집 기록"이 아니라 "컬렉션 관리"만 활성이 된다.
export function isActiveInGroup(pathname: string, href: string, items: { href: string }[]): boolean {
  if (!isActivePath(pathname, href)) {
    return false;
  }
  return !items.some(
    (other) => other.href.length > href.length && isActivePath(pathname, other.href),
  );
}

type NavLinkProps = {
  item: NavItem;
  isActive: boolean;
  onNavigate?: () => void;
  className?: string;
  // 사이드바를 접었을 때 아이콘만 보이도록 글자를 숨긴다(접근성 이름은 유지).
  hideLabel?: boolean;
};

// 헤더, 사이드바, 모바일 시트가 같은 링크 스타일을 공유한다.
export function NavLink({
  item,
  isActive,
  onNavigate,
  className,
  hideLabel = false,
}: NavLinkProps) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      title={hideLabel ? item.label : undefined}
      className={cn(
        "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-muted",
        isActive ? "bg-muted text-foreground" : "text-muted-foreground",
        className,
      )}
    >
      <Icon className="size-4 shrink-0" aria-hidden="true" />
      {hideLabel ? <span className="sr-only">{item.label}</span> : item.label}
    </Link>
  );
}
