import { Pin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { getNotices } from "@/lib/notion/notices";
import type { NoticeItem } from "@/types/notice";

// "2026-12-05" + "2026-12-07" -> "2026-12-05 ~ 2026-12-07". 시작일이 없으면 빈 문자열이다.
function formatEventPeriod(start: string | null, end: string | null): string {
  if (start === null) {
    return "";
  }
  return end === null || end === start ? start : `${start} ~ ${end}`;
}

function NoticeCard({ notice }: { notice: NoticeItem }) {
  const period = formatEventPeriod(notice.eventStartDate, notice.eventEndDate);

  return (
    <li className="space-y-2 px-4 py-4">
      <div className="flex flex-wrap items-center gap-2">
        {notice.pinned && (
          <Badge variant="secondary">
            <Pin aria-hidden className="size-3" />
            고정
          </Badge>
        )}
        <Badge variant="outline">{notice.source === "SUBMISSION" ? "제보" : "운영진"}</Badge>
        {notice.category !== null && <Badge variant="outline">{notice.category}</Badge>}
        {notice.collectionTag !== null && <Badge variant="outline">{notice.collectionTag}</Badge>}
      </div>
      <h2 className="font-medium break-keep">{notice.title}</h2>
      {period !== "" && <p className="text-sm text-muted-foreground">이벤트 일자 {period}</p>}
      {notice.body !== "" && (
        <p className="line-clamp-3 text-sm whitespace-pre-line text-muted-foreground">{notice.body}</p>
      )}
      {notice.linkUrl !== null && (
        <a
          href={notice.linkUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="inline-flex min-h-11 items-center text-sm text-primary hover:underline"
        >
          관련 링크 열기
        </a>
      )}
    </li>
  );
}

export function NoticeListSkeleton() {
  return (
    <div className="space-y-2" aria-hidden>
      {Array.from({ length: 4 }, (_, index) => (
        <Skeleton key={index} className="h-24 w-full rounded-xl" />
      ))}
    </div>
  );
}

// Notion 공지 목록. 호출 실패는 던져서 error.tsx가 오류 화면을 보여 준다(개발 환경은 샘플 폴백).
export async function NoticeList() {
  const { items, isFallback } = await getNotices();

  if (items.length === 0) {
    return <p className="text-sm text-muted-foreground">아직 등록된 공지가 없어요.</p>;
  }

  return (
    <div className="space-y-3">
      {isFallback && <Badge variant="secondary">샘플 데이터</Badge>}
      <ul className="divide-y rounded-xl border bg-card">
        {items.map((notice) => (
          <NoticeCard key={notice.id} notice={notice} />
        ))}
      </ul>
    </div>
  );
}
