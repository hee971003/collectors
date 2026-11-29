import type { Collection } from "@/types/collection";

// 백엔드 미연결 시 보여 주는 샘플 컬렉션. 특정 IP 명칭 없이 중립 이름만 쓴다.
// itemCount·ownedSpent는 lib/mock/items.ts 샘플과 집계 값이 일치한다.
export const SAMPLE_COLLECTIONS: Collection[] = [
  {
    id: 1,
    categoryId: 1,
    name: "컬렉션 A",
    emoji: "🧸",
    color: "rose",
    description: "샘플 컬렉션입니다.",
    itemCount: 4,
    ownedSpent: 61000,
    createdAt: "2026-01-05T09:00:00Z",
    updatedAt: "2026-01-05T09:00:00Z",
  },
  {
    id: 2,
    categoryId: 2,
    name: "컬렉션 B",
    emoji: "🎨",
    color: "sky",
    description: null,
    itemCount: 3,
    ownedSpent: 38000,
    createdAt: "2026-02-10T09:00:00Z",
    updatedAt: "2026-02-10T09:00:00Z",
  },
];
