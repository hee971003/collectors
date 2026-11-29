import type { Post } from "@/types/post";

// 백엔드 미연결 시 보여 주는 샘플 커뮤니티 글.
export const SAMPLE_POSTS: Post[] = [
  {
    id: 1, authorId: 2, authorNickname: "닉네임 A", categoryId: 1, title: "글 제목 1", body: "샘플 본문입니다.",
    status: "ACTIVE", likeCount: 5, commentCount: 2,
    createdAt: "2026-11-28T09:00:00Z", updatedAt: "2026-11-28T09:00:00Z",
  },
  {
    id: 2, authorId: 3, authorNickname: "닉네임 B", categoryId: 2, title: "글 제목 2", body: "샘플 본문입니다.",
    status: "ACTIVE", likeCount: 1, commentCount: 0,
    createdAt: "2026-11-27T09:00:00Z", updatedAt: "2026-11-27T09:00:00Z",
  },
];
