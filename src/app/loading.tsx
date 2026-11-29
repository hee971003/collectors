import { PageContainer } from "@/components/layout/page-container";
import { Skeleton } from "@/components/ui/skeleton";

// 페이지 데이터가 준비되기 전까지 보이는 전역 로딩 UI. 헤더와 푸터는 레이아웃에 남는다.
export default function Loading() {
  return (
    <PageContainer>
      <div aria-busy="true" aria-label="페이지 로딩 중" className="space-y-8">
        <div className="space-y-3">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    </PageContainer>
  );
}
