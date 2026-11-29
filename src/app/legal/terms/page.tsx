import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { PublicShell } from "@/components/layout/public-shell";

export const metadata: Metadata = {
  title: "이용약관",
};

// 뼈대 화면. 약관 초안은 M1 단계에서 작성한다.
export default function TermsPage() {
  return (
    <PublicShell>
      <PageContainer size="lg">
        <PageHeader title="이용약관" description="서비스 이용 조건을 안내합니다." />
        <p className="text-sm text-muted-foreground">준비 중입니다.</p>
      </PageContainer>
    </PublicShell>
  );
}
