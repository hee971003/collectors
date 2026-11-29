import type { Category } from "@/types/category";

// 백엔드 미연결 시 보여 주는 샘플 카테고리. PRD 5절의 초기 시드와 같은 구성이다.
export const SAMPLE_CATEGORIES: Category[] = [
  { id: 1, slug: "doll", name: "인형", emoji: "🧸", sortOrder: 1, active: true },
  { id: 2, slug: "figure", name: "피규어", emoji: "🤖", sortOrder: 2, active: true },
  { id: 3, slug: "goods", name: "잡화", emoji: "🎒", sortOrder: 3, active: true },
  { id: 4, slug: "card", name: "카드·트레이딩 카드", emoji: "🃏", sortOrder: 4, active: true },
  { id: 5, slug: "stationery", name: "문구·스티커", emoji: "✏️", sortOrder: 5, active: true },
  { id: 6, slug: "fashion", name: "패션 잡화", emoji: "👜", sortOrder: 6, active: true },
  { id: 7, slug: "album", name: "앨범·음반", emoji: "💿", sortOrder: 7, active: true },
  { id: 8, slug: "etc", name: "기타", emoji: "📦", sortOrder: 8, active: true },
];
