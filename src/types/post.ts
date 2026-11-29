// 글·댓글·자랑이 공유하는 콘텐츠 상태. HIDDEN·DELETED는 일반 사용자 응답에서 제외된다.
export type ContentStatus = "ACTIVE" | "HIDDEN" | "DELETED";

// 좋아요·댓글 대상 종류
export type ReactionTargetType = "POST" | "SHOWCASE";

export type Post = {
  id: number;
  authorId: number;
  authorNickname: string | null; // 탈퇴한 사용자는 null
  categoryId: number;
  title: string;
  body: string;
  status: ContentStatus;
  likeCount: number;
  commentCount: number;
  likedByMe?: boolean; // 상세 응답에만 포함
  createdAt: string;
  updatedAt: string;
};

// 글·자랑 공용 댓글. 대댓글은 없다.
export type Comment = {
  id: number;
  authorId: number;
  authorNickname: string | null;
  targetType: ReactionTargetType;
  targetId: number;
  body: string;
  status: ContentStatus;
  createdAt: string;
  updatedAt: string;
};
