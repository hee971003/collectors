import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";

export const metadata: Metadata = {
  title: "컬렉션 관리",
};

// 뼈대 화면. 기능은 M2 단계에서 구현한다.
export default function CollectionManagePage() {
  return (
    <PageContainer size="lg">
      <PageHeader title="컬렉션 관리" description="카테고리별 컬렉션을 추가하고 정리합니다." />
      <p className="text-sm text-muted-foreground">준비 중입니다.</p>
    </PageContainer>
  );
}
