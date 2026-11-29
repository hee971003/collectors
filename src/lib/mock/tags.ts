import type { Tag } from "@/types/collection";

// 백엔드 미연결 시 보여 주는 샘플 태그.
export const SAMPLE_TAGS: Tag[] = [
  { id: 1, collectionId: 1, name: "캐릭터 1", emoji: "🐰", color: "sky", itemCount: 2 },
  { id: 2, collectionId: 1, name: "캐릭터 2", emoji: "🐻", color: "amber", itemCount: 1 },
  { id: 3, collectionId: 1, name: "캐릭터 3", emoji: "🐱", color: "violet", itemCount: 1 },
  { id: 4, collectionId: 2, name: "카테고리 1", emoji: "📀", color: "teal", itemCount: 2 },
];
