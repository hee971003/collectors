import Link from "next/link";
import { Container } from "@/components/layout/container";
import { SAMPLE_CATEGORIES } from "@/lib/mock/categories";

const VISIBLE_COUNT = 3;

// 카테고리 카드. 카드는 3개만 보이고 나머지는 "더 보기" 카드로 묶는다.
// 카테고리별 게시판(/community/[categorySlug])이 생기기 전까지는 커뮤니티 홈으로 이동한다.
export function HomeCategories() {
  const visible = SAMPLE_CATEGORIES.slice(0, VISIBLE_COUNT);
  const rest = SAMPLE_CATEGORIES.slice(VISIBLE_COUNT);
  const restSummary = rest.length > 0 ? `${rest.slice(0, 2).map((item) => item.name).join(", ")}…` : "";

  return (
    <section aria-labelledby="categories-title" className="py-10">
      <Container className="space-y-4">
        <h2 id="categories-title" className="text-xl font-semibold">
          무엇을 모으세요?
        </h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {visible.map((category) => (
            <li key={category.id}>
              <Link
                href="/community"
                className="flex min-h-28 flex-col justify-between rounded-xl border bg-card p-4 transition-colors hover:border-primary"
              >
                <span aria-hidden="true" className="text-3xl">
                  {category.emoji}
                </span>
                <span className="font-medium">{category.name}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/community"
              className="flex min-h-28 flex-col justify-between rounded-xl border bg-card p-4 transition-colors hover:border-primary"
            >
              <span className="font-medium">더 보기</span>
              <span className="line-clamp-2 text-sm break-keep text-muted-foreground">
                {restSummary}
              </span>
            </Link>
          </li>
        </ul>
      </Container>
    </section>
  );
}
