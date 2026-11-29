// 이전 스타터의 가짜 사용자 목록용 타입. users-table·users-list 등을 교체한 뒤 함께 삭제한다(PRD 4.5).
// 새 로그인 사용자 타입은 types/user.ts의 CurrentUser를 쓴다.
export type UserStatus = "ACTIVE" | "PENDING" | "INACTIVE";

export type User = {
  id: number;
  name: string;
  email: string;
  createdAt: string;
  role?: string | null;
  status?: UserStatus | null;
};
