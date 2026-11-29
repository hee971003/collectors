import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { PublicShell } from "@/components/layout/public-shell";

export const metadata: Metadata = {
  title: "개인정보처리방침",
};

// 뼈대 화면. 방침 초안은 M1 단계에서 작성한다.
export default function PrivacyPage() {
  return (
    <PublicShell>
      <PageContainer size="lg">
        <PageHeader title="개인정보처리방침" description="개인정보 수집과 이용 방침을 안내합니다." />
        <p className="text-sm text-muted-foreground">준비 중입니다.</p>
      </PageContainer>
    </PublicShell>
  );
}
