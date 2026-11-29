import type { User } from "@/types/legacy-user";

// 백엔드 미연결 시 보여 주는 샘플 사용자 목록. 실제 개인 정보가 아닌 예시 데이터다.
export const SAMPLE_USERS: User[] = [
  { id: 1, name: "김민수", email: "minsu@example.com", role: "관리자", status: "ACTIVE", createdAt: "2026-01-03" },
  { id: 2, name: "이서연", email: "seoyeon@example.com", role: "편집자", status: "ACTIVE", createdAt: "2026-01-11" },
  { id: 3, name: "박지훈", email: "jihun@example.com", role: "뷰어", status: "PENDING", createdAt: "2026-02-02" },
  { id: 4, name: "최유진", email: "yujin@example.com", role: "편집자", status: "INACTIVE", createdAt: "2026-02-14" },
  { id: 5, name: "정하준", email: "hajun@example.com", role: "뷰어", status: "ACTIVE", createdAt: "2026-03-01" },
  { id: 6, name: "강지안", email: "jian@example.com", role: "뷰어", status: "PENDING", createdAt: "2026-03-19" },
  { id: 7, name: "윤도현", email: "dohyun@example.com", role: "편집자", status: "ACTIVE", createdAt: "2026-04-05" },
  { id: 8, name: "장수아", email: "sua@example.com", role: "뷰어", status: "ACTIVE", createdAt: "2026-04-22" },
  { id: 9, name: "임재원", email: "jaewon@example.com", role: "관리자", status: "INACTIVE", createdAt: "2026-05-08" },
  { id: 10, name: "한예린", email: "yerin@example.com", role: "뷰어", status: "PENDING", createdAt: "2026-06-12" },
  { id: 11, name: "오태윤", email: "taeyun@example.com", role: "편집자", status: "ACTIVE", createdAt: "2026-07-30" },
  { id: 12, name: "신다은", email: "daeun@example.com", role: "뷰어", status: "ACTIVE", createdAt: "2026-09-01" },
];
