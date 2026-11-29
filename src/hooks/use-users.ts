import { useFallbackQuery } from "@/hooks/use-fallback-query";
import { getUsers } from "@/lib/api/users";
import { SAMPLE_USERS } from "@/lib/mock/users";
import type { User } from "@/types/legacy-user";

export const USERS_QUERY_KEY = ["users"] as const;

// 백엔드 실패 시 샘플 사용자 목록으로 대체한다(isFallback으로 구분).
export function useUsers() {
  return useFallbackQuery<User[]>({
    queryKey: USERS_QUERY_KEY,
    queryFn: getUsers,
    fallbackData: SAMPLE_USERS,
  });
}
