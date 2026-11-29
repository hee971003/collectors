import Link from "next/link";
import { PublicShell } from "@/components/layout/public-shell";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <PublicShell>
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-20 text-center">
        <p className="text-sm font-medium text-muted-foreground">404</p>
        <h1 className="text-2xl font-bold tracking-tight break-keep sm:text-3xl">
          페이지를 찾을 수 없습니다
        </h1>
        <p className="break-keep text-muted-foreground">
          요청하신 주소가 잘못되었거나 이동되었을 수 있습니다.
        </p>
        <Button asChild className="mt-2">
          <Link href="/">홈으로 돌아가기</Link>
        </Button>
        <p className="mt-6 max-w-xl text-xs break-keep text-muted-foreground">{siteConfig.disclaimer}</p>
      </div>
    </PublicShell>
  );
}
