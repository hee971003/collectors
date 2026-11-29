import { RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type FallbackNoticeProps = {
  isFallback: boolean;
  error: string | null;
  onRetry: () => void;
};

// 백엔드 응답 대신 샘플 데이터를 보여 줄 때 그 사실을 알려 주는 안내 영역.
export function FallbackNotice({ isFallback, error, onRetry }: FallbackNoticeProps) {
  if (!isFallback) return null;

  return (
    <div className="flex flex-col gap-3 rounded-lg border bg-muted/50 p-4 text-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="secondary">샘플 데이터</Badge>
        {error && <span className="text-muted-foreground">{error}</span>}
      </div>
      <Button variant="outline" size="sm" onClick={onRetry} className="w-fit">
        <RefreshCw data-icon="inline-start" />
        다시 시도
      </Button>
    </div>
  );
}
