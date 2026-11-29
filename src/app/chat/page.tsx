import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { PublicShell } from "@/components/layout/public-shell";

export const metadata: Metadata = {
  title: "채팅",
};

// 뼈대 화면. 기능은 M6 단계에서 구현한다.
export default function ChatPage() {
  return (
    <PublicShell>
      <PageContainer size="lg">
        <PageHeader title="채팅" description="카테고리별 채팅방에서 실시간으로 대화합니다." />
        <p className="text-sm text-muted-foreground">준비 중입니다.</p>
      </PageContainer>
    </PublicShell>
  );
}
