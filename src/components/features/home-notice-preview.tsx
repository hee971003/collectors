import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { getNotices } from "@/lib/notion/notices";
import type { NoticeListResult } from "@/types/notice";

const PREVIEW_COUNT = 3;

// "2026-12-05" -> "12.05". 이벤트 일자가 없으면 빈 문자열이다.
function formatEventDate(value: string | null): string {
  if (value === null || value.length < 10) {
    return "";
  }
  return `${value.slice(5, 7)}.${value.slice(8, 10)}`;
}

// 서버에서 Notion을 읽어 최신 공지를 보여 준다. 실패해도 홈 전체가 깨지지 않도록 이 영역에서만 안내한다.
async function NoticePreviewList() {
  let result: NoticeListResult | null = null;
  try {
    result = await getNotices(PREVIEW_COUNT);
  } catch {
    // 원인은 getNotices가 서버 로그에 남긴다.
  }

  if (result === null) {
    return <p className="text-sm text-muted-foreground">공지를 불러오지 못했어요. 잠시 후 다시 확인해 주세요.</p>;
  }
  if (result.items.length === 0) {
    return <p className="text-sm text-muted-foreground">아직 등록된 공지가 없어요.</p>;
  }

  return (
    <>
      {result.isFallback && <Badge variant="secondary">샘플</Badge>}
      <ul className="divide-y rounded-xl border bg-card">
        {result.items.map((notice) => (
          <li key={notice.id} className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="truncate">{notice.title}</span>
            <span className="shrink-0 text-sm text-muted-foreground">{formatEventDate(notice.eventStartDate)}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function NoticePreviewSkeleton() {
  return (
    <div className="space-y-2" aria-hidden>
      {Array.from({ length: PREVIEW_COUNT }, (_, index) => (
        <Skeleton key={index} className="h-12 w-full rounded-xl" />
      ))}
    </div>
  );
}

// 최신 공지 3건 미리보기. 데이터는 Notion 공지 데이터베이스이며, 개발 환경에서 폴백했을 때만 "샘플" 배지를 보인다.
export function HomeNoticePreview() {
  return (
    <section aria-labelledby="notices-title" className="py-10">
      <Container className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 id="notices-title" className="text-xl font-semibold">
            최신 공지
          </h2>
          <Link href="/notices" className="inline-flex min-h-11 items-center text-sm text-primary hover:underline">
            전체 보기
          </Link>
        </div>
        <Suspense fallback={<NoticePreviewSkeleton />}>
          <NoticePreviewList />
        </Suspense>
      </Container>
    </section>
  );
}
