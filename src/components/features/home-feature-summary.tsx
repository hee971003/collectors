import { MessagesSquare, NotebookPen, Wallet, type LucideIcon } from "lucide-react";
import { Container } from "@/components/layout/container";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const FEATURES: Feature[] = [
  { icon: NotebookPen, title: "수집 기록", description: "사진과 정품·가품 여부까지 기록" },
  { icon: Wallet, title: "가계부", description: "쓴 돈이 자동으로 모여요" },
  { icon: MessagesSquare, title: "커뮤니티", description: "공지, 자랑, 채팅을 한곳에서" },
];

// 핵심 기능 한 줄 카드 3개(아이콘 + 제목 + 한 줄 설명).
export function HomeFeatureSummary() {
  return (
    <section aria-labelledby="features-title" className="py-10">
      <Container className="space-y-4">
        <h2 id="features-title" className="text-xl font-semibold">
          이런 걸 할 수 있어요
        </h2>
        <ul className="grid gap-3 md:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <li key={feature.title} className="flex items-start gap-3 rounded-xl border bg-card p-4">
                <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                <div className="space-y-1">
                  <p className="font-medium">{feature.title}</p>
                  <p className="text-sm break-keep text-muted-foreground">{feature.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
