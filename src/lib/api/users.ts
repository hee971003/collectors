import { apiRequest } from "@/lib/api/client";
import type { User } from "@/types/legacy-user";

// 사용자 목록 조회: GET /api/v1/users. 실패 시 훅 계층에서 샘플 데이터로 대체된다.
export function getUsers(signal?: AbortSignal): Promise<User[]> {
  return apiRequest<User[]>("/api/v1/users", { method: "GET", signal });
}
