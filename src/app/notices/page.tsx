import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { PublicShell } from "@/components/layout/public-shell";

export const metadata: Metadata = {
  title: "공지",
};

// 뼈대 화면. 기능은 M4 단계에서 구현한다.
export default function NoticesPage() {
  return (
    <PublicShell>
      <PageContainer size="lg">
        <PageHeader title="공지" description="행사와 발매 소식을 모아 봅니다." />
        <p className="text-sm text-muted-foreground">준비 중입니다.</p>
      </PageContainer>
    </PublicShell>
  );
}
