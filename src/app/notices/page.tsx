import type { Metadata } from "next";
import { Suspense } from "react";
import { NoticeList, NoticeListSkeleton } from "@/components/features/notice-list";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { PublicShell } from "@/components/layout/public-shell";

export const metadata: Metadata = {
  title: "공지",
};

// 공지는 Notion 데이터베이스에서 서버가 읽는다. 필터·제보는 M4 단계에서 구현한다.
export default function NoticesPage() {
  return (
    <PublicShell>
      <PageContainer size="lg">
        <PageHeader title="공지" description="행사와 발매 소식을 모아 봅니다." />
        <Suspense fallback={<NoticeListSkeleton />}>
          <NoticeList />
        </Suspense>
      </PageContainer>
    </PublicShell>
  );
}
