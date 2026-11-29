import { apiRequest } from "@/lib/api/client";
import type { LedgerSummary } from "@/types/ledger";

// 가계부 요약 조회: GET /api/v1/ledger/summary.
// 필터(categoryId, collectionId, months)는 M3에서 추가한다.
export function getLedgerSummary(signal?: AbortSignal): Promise<LedgerSummary> {
  return apiRequest<LedgerSummary>("/api/v1/ledger/summary", { method: "GET", signal });
}
