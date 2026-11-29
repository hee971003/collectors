import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { PublicShell } from "@/components/layout/public-shell";

export const metadata: Metadata = {
  title: "저작권 안내",
};

// 뼈대 화면. 안내문은 M5 단계에서 작성한다.
export default function CopyrightPage() {
  return (
    <PublicShell>
      <PageContainer size="lg">
        <PageHeader title="저작권 안내" description="저작권 침해 신고와 권리자 요청 절차를 안내합니다." />
        <p className="text-sm text-muted-foreground">준비 중입니다.</p>
      </PageContainer>
    </PublicShell>
  );
}
