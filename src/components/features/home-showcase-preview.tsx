import { Heart, ImageIcon } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { SAMPLE_SHOWCASES } from "@/lib/mock/showcases";

// 인기 자랑 3건 미리보기. 백엔드 연동(M5) 전까지는 샘플이며 그 사실을 배지로 알린다.
// 공식 이미지를 쓰지 않으므로 이미지가 없으면 아이콘 자리표시를 보여 준다.
export function HomeShowcasePreview() {
  const showcases = SAMPLE_SHOWCASES.slice(0, 3);

  return (
    <section aria-labelledby="showcases-title" className="py-10">
      <Container className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 id="showcases-title" className="flex items-center gap-2 text-xl font-semibold">
            인기 자랑
            <Badge variant="secondary">샘플</Badge>
          </h2>
          <Link href="/gallery" className="inline-flex min-h-11 items-center text-sm text-primary hover:underline">
            전체 보기
          </Link>
        </div>
        {showcases.length === 0 ? (
          <p className="text-sm text-muted-foreground">아직 올라온 작품이 없어요.</p>
        ) : (
          <ul className="grid grid-cols-3 gap-3">
            {showcases.map((showcase) => (
              <li key={showcase.id} className="space-y-2">
                <div className="flex aspect-square items-center justify-center rounded-xl border bg-card text-muted-foreground">
                  <ImageIcon aria-hidden="true" className="size-8" />
                </div>
                <p className="truncate text-sm font-medium">{showcase.title}</p>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Heart aria-hidden="true" className="size-3.5" />
                  <span className="sr-only">좋아요</span>
                  {showcase.likeCount}
                </p>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
