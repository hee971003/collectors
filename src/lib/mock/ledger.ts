import type { LedgerSummary } from "@/types/ledger";

// 백엔드 미연결 시 보여 주는 샘플 가계부. lib/mock/items.ts 샘플과 집계 값이 일치한다(PRD 5절 집계 규칙).
// 정품 60,000 + 가품 30,000 + 미확인 16,000 = 총 지출 106,000.
export const SAMPLE_LEDGER: LedgerSummary = {
  totalOwnedCount: 7,
  totalSpent: 106000,
  spentByAuthenticity: { genuine: 60000, fake: 30000, unknown: 16000 },
  preorderAmount: 48000,
  wishlistEstimate: 42000,
  wishlistMissingPriceCount: 1,
  monthlySpending: [
    { month: "2025-12", amount: 0, fakeAmount: 0 },
    { month: "2026-01", amount: 0, fakeAmount: 0 },
    { month: "2026-02", amount: 0, fakeAmount: 0 },
    { month: "2026-03", amount: 0, fakeAmount: 0 },
    { month: "2026-04", amount: 0, fakeAmount: 0 },
    { month: "2026-05", amount: 0, fakeAmount: 0 },
    { month: "2026-06", amount: 0, fakeAmount: 0 },
    { month: "2026-07", amount: 0, fakeAmount: 0 },
    { month: "2026-08", amount: 15000, fakeAmount: 0 },
    { month: "2026-09", amount: 16000, fakeAmount: 0 },
    { month: "2026-10", amount: 52000, fakeAmount: 30000 },
    { month: "2026-11", amount: 23000, fakeAmount: 0 },
  ],
  byCategory: [
    { id: 1, name: "인형", emoji: "🧸", color: "rose", count: 4, amount: 61000, fakeAmount: 30000 },
    { id: 2, name: "피규어", emoji: "🤖", color: "sky", count: 2, amount: 38000, fakeAmount: 0 },
    { id: 3, name: "잡화", emoji: "🎒", color: "amber", count: 1, amount: 7000, fakeAmount: 0 },
  ],
  byCollection: [
    { id: 1, name: "컬렉션 A", emoji: "🧸", color: "rose", count: 4, amount: 61000, fakeAmount: 30000 },
    { id: 2, name: "컬렉션 B", emoji: "🎨", color: "sky", count: 2, amount: 38000, fakeAmount: 0 },
    { id: null, name: "컬렉션 없음", emoji: null, color: "slate", count: 1, amount: 7000, fakeAmount: 0 },
  ],
};
