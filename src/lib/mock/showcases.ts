import type { Showcase } from "@/types/showcase";

// 백엔드 미연결 시 보여 주는 샘플 자랑 작품. 공식 이미지를 쓰지 않으므로 images는 비워 두고
// 화면에서 아이콘 자리표시를 보여 준다.
export const SAMPLE_SHOWCASES: Showcase[] = [
  {
    id: 1, authorId: 2, authorNickname: "닉네임 A", categoryId: 1, title: "작품 1", description: "샘플 설명입니다.",
    images: [], status: "ACTIVE", likeCount: 24, commentCount: 3,
    createdAt: "2026-11-26T09:00:00Z", updatedAt: "2026-11-26T09:00:00Z",
  },
  {
    id: 2, authorId: 3, authorNickname: "닉네임 B", categoryId: 3, title: "작품 2", description: null,
    images: [], status: "ACTIVE", likeCount: 17, commentCount: 1,
    createdAt: "2026-11-25T09:00:00Z", updatedAt: "2026-11-25T09:00:00Z",
  },
  {
    id: 3, authorId: 2, authorNickname: "닉네임 A", categoryId: 2, title: "작품 3", description: "샘플 설명입니다.",
    images: [], status: "ACTIVE", likeCount: 9, commentCount: 0,
    createdAt: "2026-11-24T09:00:00Z", updatedAt: "2026-11-24T09:00:00Z",
  },
];
