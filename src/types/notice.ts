export type NoticeSource = "ADMIN" | "SUBMISSION";
export type NoticeStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";
export type NoticeSubmissionStatus = "PENDING" | "APPROVED" | "REJECTED";

// Notion 데이터베이스에서 읽어 온 공지. 백엔드 Notice와 달리 id는 Notion 페이지 ID(문자열)이다.
export type NoticeItem = {
  id: string;
  title: string;
  body: string;
  pinned: boolean; // 목록 상단 고정
  category: string | null; // 카테고리 이름(Notion 선택지)
  collectionTag: string | null;
  eventStartDate: string | null; // YYYY-MM-DD
  eventEndDate: string | null;
  linkUrl: string | null;
  source: NoticeSource;
  publishedAt: string | null;
  lastEditedAt: string;
};

// 공지 조회 결과. isFallback이 true면 Notion이 아닌 샘플이다(개발 환경 한정).
export type NoticeListResult = {
  items: NoticeItem[];
  isFallback: boolean;
};

export type Notice = {
  id: number;
  authorId: number;
  categoryId: number | null;
  collectionTag: string | null; // 자유 입력 문자열
  title: string;
  body: string;
  eventStartDate: string | null; // YYYY-MM-DD
  eventEndDate: string | null;
  linkUrl: string | null;
  source: NoticeSource;
  status: NoticeStatus;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

// 회원 제보. 승인되면 Notice(source SUBMISSION)가 만들어지고 noticeId로 연결된다.
export type NoticeSubmission = {
  id: number;
  submitterId: number;
  categoryId: number | null;
  collectionTag: string | null;
  title: string;
  body: string;
  eventStartDate: string | null;
  eventEndDate: string | null;
  linkUrl: string | null;
  status: NoticeSubmissionStatus;
  rejectReason: string | null;
  reviewedBy: number | null;
  reviewedAt: string | null;
  noticeId: number | null;
  createdAt: string;
  updatedAt: string;
};
