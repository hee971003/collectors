// 공지 데이터베이스의 속성 이름과 선택지 값. Notion 쪽 이름을 바꾸면 여기만 고친다.
export const NOTICE_PROPERTY = {
  title: "제목",
  status: "상태", // select
  publishedAt: "게시일", // date
  pinned: "고정", // checkbox
  category: "카테고리", // select
  collectionTag: "컬렉션 태그", // rich_text
  eventDate: "이벤트 일자", // date (시작~종료)
  linkUrl: "링크", // url
  source: "출처", // select
  body: "본문", // rich_text
} as const;

export const NOTICE_STATUS_PUBLISHED = "게시";
export const NOTICE_SOURCE_SUBMISSION = "제보";
