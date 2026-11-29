import { useQuery, type QueryKey } from "@tanstack/react-query";
import { getErrorMessage } from "@/lib/api/errors";

type FallbackQueryOptions<T> = {
  queryKey: QueryKey;
  queryFn: (signal: AbortSignal) => Promise<T>;
  fallbackData: T;
};

export type FallbackQueryResult<T> = {
  data: T | null;
  isLoading: boolean;
  // true면 백엔드 응답 대신 fallbackData(샘플)가 표시 중이라는 뜻이다.
  isFallback: boolean;
  error: string | null;
  refetch: () => void;
};

// TanStack Query로 가져오고, 실패하면 fallbackData로 대체한다. 원인 메시지는 error로 함께 준다.
export function useFallbackQuery<T>({
  queryKey,
  queryFn,
  fallbackData,
}: FallbackQueryOptions<T>): FallbackQueryResult<T> {
  const query = useQuery({
    queryKey,
    queryFn: ({ signal }) => queryFn(signal),
  });

  return {
    data: query.isError ? fallbackData : (query.data ?? null),
    isLoading: query.isPending,
    isFallback: query.isError,
    error: getErrorMessage(query.error),
    refetch: () => {
      void query.refetch();
    },
  };
}
