export type UserRole = "USER" | "ADMIN";
export type UserStatus = "ACTIVE" | "SUSPENDED";

// 로그인한 사용자(GET /api/v1/users/me).
export type CurrentUser = {
  id: number;
  nickname: string | null; // 온보딩 전에는 null
  avatarUrl: string | null;
  role: UserRole;
  status: UserStatus;
  suspendedUntil: string | null;
  onboarded: boolean;
};
