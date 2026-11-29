import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { SAMPLE_NOTICES } from "@/lib/mock/notices";

// "2026-12-05" -> "12.05". 이벤트 일자가 없으면 빈 문자열이다.
function formatEventDate(value: string | null): string {
  if (value === null || value.length < 10) {
    return "";
  }
  return `${value.slice(5, 7)}.${value.slice(8, 10)}`;
}

// 최신 공지 3건 미리보기. 백엔드 연동(M4) 전까지는 샘플이며 그 사실을 배지로 알린다.
export function HomeNoticePreview() {
  const notices = SAMPLE_NOTICES.slice(0, 3);

  return (
    <section aria-labelledby="notices-title" className="py-10">
      <Container className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 id="notices-title" className="flex items-center gap-2 text-xl font-semibold">
            최신 공지
            <Badge variant="secondary">샘플</Badge>
          </h2>
          <Link href="/notices" className="inline-flex min-h-11 items-center text-sm text-primary hover:underline">
            전체 보기
          </Link>
        </div>
        {notices.length === 0 ? (
          <p className="text-sm text-muted-foreground">아직 등록된 공지가 없어요.</p>
        ) : (
          <ul className="divide-y rounded-xl border bg-card">
            {notices.map((notice) => (
              <li key={notice.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="truncate">{notice.title}</span>
                <span className="shrink-0 text-sm text-muted-foreground">
                  {formatEventDate(notice.eventStartDate)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
