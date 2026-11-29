import type { ContentStatus } from "@/types/post";

export type ShowcaseImage = {
  id: number;
  url: string; // 공개 CDN URL
  sortOrder: number;
};

// 자랑방 게시물. 직접 만든 작품 이미지 1~5장을 담는다.
export type Showcase = {
  id: number;
  authorId: number;
  authorNickname: string | null; // 탈퇴한 사용자는 null
  categoryId: number;
  title: string;
  description: string | null;
  images: ShowcaseImage[];
  status: ContentStatus;
  likeCount: number;
  commentCount: number;
  likedByMe?: boolean; // 상세 응답에만 포함
  createdAt: string;
  updatedAt: string;
};
