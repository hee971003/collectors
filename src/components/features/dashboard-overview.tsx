"use client";

import { FallbackNotice } from "@/components/common/fallback-notice";
import { StatCard } from "@/components/common/stat-card";
import { WeeklyVisitsChart } from "@/components/features/weekly-visits-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useLedgerSummary } from "@/hooks/use-ledger-summary";

// 대시보드 본문. 데이터는 훅이 가져오며, 백엔드가 없으면 샘플 데이터가 표시된다.
export function DashboardOverview() {
  const { data, isLoading, isFallback, error, refetch } = useLedgerSummary();

  if (isLoading || data === null) {
    return <Skeleton className="h-96 w-full" />;
  }

  return (
    <div className="space-y-6">
      <FallbackNotice isFallback={isFallback} error={error} onRetry={refetch} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="총 수집 수" value={data.totalOwnedCount} />
        <StatCard label="총 지출" value={data.totalSpent} />
        <StatCard label="예약 금액" value={data.preorderAmount} />
        <StatCard label="위시 예상 금액" value={data.wishlistEstimate} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>월별 지출</CardTitle>
        </CardHeader>
        <CardContent>
          <WeeklyVisitsChart
            data={data.monthlySpending.map((item) => ({ day: item.month, count: item.amount }))}
          />
        </CardContent>
      </Card>
    </div>
  );
}
