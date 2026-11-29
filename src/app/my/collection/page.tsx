import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";

export const metadata: Metadata = {
  title: "내 수집 기록",
};

// 뼈대 화면. 기능은 M2 단계에서 구현한다.
export default function MyCollectionPage() {
  return (
    <PageContainer size="lg">
      <PageHeader title="내 수집 기록" description="모은 수집품을 카테고리·컬렉션별로 검색하고 관리합니다." />
      <p className="text-sm text-muted-foreground">준비 중입니다.</p>
    </PageContainer>
  );
}
