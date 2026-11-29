import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";

export const metadata: Metadata = {
  title: "내 프로필",
};

// 뼈대 화면. 기능은 M1 단계에서 구현한다.
export default function MyProfilePage() {
  return (
    <PageContainer size="lg">
      <PageHeader title="내 프로필" description="닉네임과 소개를 관리합니다." />
      <p className="text-sm text-muted-foreground">준비 중입니다.</p>
    </PageContainer>
  );
}
