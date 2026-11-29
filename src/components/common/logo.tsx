import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

// 임시 로고 마크. 실제 로고가 생기면 이 파일의 LogoMark만 교체하면 된다.
function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-6 shrink-0", className)}>
      <rect width="24" height="24" rx="6" fill="currentColor" />
      <path
        d="M7 16 L12 7 L17 16"
        fill="none"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ stroke: "var(--background)" }}
      />
    </svg>
  );
}

type LogoProps = {
  // mark: 마크만 표시(좁은 공간용), full: 마크와 사이트 이름
  variant?: "full" | "mark";
  className?: string;
};

// 홈으로 가는 로고 링크. 사이트 이름은 siteConfig.name 한 곳에서 가져온다.
export function Logo({ variant = "full", className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={siteConfig.name}
      className={cn("inline-flex items-center gap-2 font-semibold tracking-tight", className)}
    >
      <LogoMark />
      {variant === "full" && <span className="text-base">{siteConfig.name}</span>}
    </Link>
  );
}
