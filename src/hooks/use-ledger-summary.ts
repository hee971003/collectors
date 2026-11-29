import { useFallbackQuery } from "@/hooks/use-fallback-query";
import { getLedgerSummary } from "@/lib/api/ledger";
import { SAMPLE_LEDGER } from "@/lib/mock/ledger";
import type { LedgerSummary } from "@/types/ledger";

export const LEDGER_QUERY_KEY = ["ledger", "summary"] as const;

// 백엔드 실패 시 샘플 가계부 데이터로 대체한다(isFallback으로 구분).
export function useLedgerSummary() {
  return useFallbackQuery<LedgerSummary>({
    queryKey: LEDGER_QUERY_KEY,
    queryFn: getLedgerSummary,
    fallbackData: SAMPLE_LEDGER,
  });
}
