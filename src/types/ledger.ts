import type { ColorKey } from "@/types/collection";

// 백엔드 가계부 응답 형식(GET /api/v1/ledger/summary). 집계 규칙은 PRD 5절을 따른다.
export type RatioItem = {
  id: number | null; // 컬렉션 없음 = null
  name: string;
  emoji: string | null;
  color: ColorKey;
  count: number;
  amount: number;
  fakeAmount: number;
};

export type MonthlySpending = {
  month: string; // YYYY-MM
  amount: number;
  fakeAmount: number;
};

// 정품·가품·미확인 지출. 세 값의 합은 항상 totalSpent와 같다.
export type SpentByAuthenticity = {
  genuine: number;
  fake: number;
  unknown: number;
};

export type LedgerSummary = {
  totalOwnedCount: number;
  totalSpent: number;
  spentByAuthenticity: SpentByAuthenticity;
  preorderAmount: number;
  wishlistEstimate: number;
  wishlistMissingPriceCount: number;
  monthlySpending: MonthlySpending[];
  byCategory: RatioItem[];
  byCollection: RatioItem[];
};
