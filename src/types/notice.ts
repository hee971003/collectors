export type NoticeSource = "ADMIN" | "SUBMISSION";
export type NoticeStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";
export type NoticeSubmissionStatus = "PENDING" | "APPROVED" | "REJECTED";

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
