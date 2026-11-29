import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { PublicShell } from "@/components/layout/public-shell";

export const metadata: Metadata = {
  title: "자랑방",
};

// 뼈대 화면. 기능은 M5 단계에서 구현한다.
export default function GalleryPage() {
  return (
    <PublicShell>
      <PageContainer size="lg">
        <PageHeader title="자랑방" description="직접 만든 작품을 올리고 구경합니다." />
        <p className="text-sm text-muted-foreground">준비 중입니다.</p>
      </PageContainer>
    </PublicShell>
  );
}
