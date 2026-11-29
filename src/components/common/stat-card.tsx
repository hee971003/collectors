import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StatCardProps = {
  label: string;
  value: number;
  // 지난 기간 대비 증감률(%). 음수면 빨간색으로 표시하고, 없으면 증감 영역을 숨긴다.
  changeRate?: number;
};

// 숫자 지표를 보여 주는 카드. 도메인 타입을 몰라도 쓸 수 있도록 값만 받는다.
export function StatCard({ label, value, changeRate }: StatCardProps) {
  const isUp = (changeRate ?? 0) >= 0;

  return (
    <Card>
      <CardHeader>
        <CardDescription>{label}</CardDescription>
        <p className="text-2xl font-bold tracking-tight">{value.toLocaleString("ko-KR")}</p>
      </CardHeader>
      {changeRate !== undefined && (
        <CardContent>
          <p className={cn("text-sm font-medium", isUp ? "text-green-600 dark:text-green-400" : "text-destructive")}>
            {isUp ? "▲" : "▼"} {Math.abs(changeRate).toFixed(1)}%
            <span className="ml-1 font-normal text-muted-foreground">지난주 대비</span>
          </p>
        </CardContent>
      )}
    </Card>
  );
}
