import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { PublicShell } from "@/components/layout/public-shell";

export const metadata: Metadata = {
  title: "로그인",
};

// 뼈대 화면. 소셜 로그인은 M1 단계에서 구현한다.
export default function LoginPage() {
  return (
    <PublicShell>
      <PageContainer size="lg">
        <PageHeader title="로그인" description="카카오 또는 구글 계정으로 시작합니다." />
        <p className="text-sm text-muted-foreground">준비 중입니다.</p>
      </PageContainer>
    </PublicShell>
  );
}
