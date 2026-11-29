import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { PublicShell } from "@/components/layout/public-shell";

export const metadata: Metadata = {
  title: "커뮤니티",
};

// 뼈대 화면. 기능은 M5 단계에서 구현한다.
export default function CommunityPage() {
  return (
    <PublicShell>
      <PageContainer size="lg">
        <PageHeader title="커뮤니티" description="카테고리별 게시판에서 이야기를 나눕니다." />
        <p className="text-sm text-muted-foreground">준비 중입니다.</p>
      </PageContainer>
    </PublicShell>
  );
}
