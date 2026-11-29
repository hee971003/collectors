import type { Notice } from "@/types/notice";

// 백엔드 미연결 시 보여 주는 샘플 공지. 제목은 중립 표현만 쓴다.
export const SAMPLE_NOTICES: Notice[] = [
  {
    id: 1, authorId: 1, categoryId: 1, collectionTag: null, title: "공지 제목 1", body: "샘플 공지 본문입니다.",
    eventStartDate: "2026-12-05", eventEndDate: null, linkUrl: null, source: "ADMIN", status: "PUBLISHED",
    publishedAt: "2026-11-27T09:00:00Z", createdAt: "2026-11-27T09:00:00Z", updatedAt: "2026-11-27T09:00:00Z",
  },
  {
    id: 2, authorId: 1, categoryId: 2, collectionTag: "컬렉션 B", title: "공지 제목 2", body: "샘플 공지 본문입니다.",
    eventStartDate: "2026-12-10", eventEndDate: "2026-12-12", linkUrl: null, source: "SUBMISSION", status: "PUBLISHED",
    publishedAt: "2026-11-26T09:00:00Z", createdAt: "2026-11-26T09:00:00Z", updatedAt: "2026-11-26T09:00:00Z",
  },
  {
    id: 3, authorId: 1, categoryId: null, collectionTag: null, title: "공지 제목 3", body: "샘플 공지 본문입니다.",
    eventStartDate: "2026-12-15", eventEndDate: null, linkUrl: null, source: "ADMIN", status: "PUBLISHED",
    publishedAt: "2026-11-25T09:00:00Z", createdAt: "2026-11-25T09:00:00Z", updatedAt: "2026-11-25T09:00:00Z",
  },
];
