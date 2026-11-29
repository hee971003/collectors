import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";

export const metadata: Metadata = {
  title: "가계부",
};

// 뼈대 화면. 기능은 M3 단계에서 구현한다.
export default function LedgerPage() {
  return (
    <PageContainer size="lg">
      <PageHeader title="가계부" description="쓴 돈과 수집 현황을 한눈에 확인합니다." />
      <p className="text-sm text-muted-foreground">준비 중입니다.</p>
    </PageContainer>
  );
}
