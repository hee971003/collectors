import { useQuery } from "@tanstack/react-query";
import { getErrorMessage } from "@/lib/api/errors";
import { getHealthStatus } from "@/lib/api/system";

// 헬스체크는 샘플 데이터로 대체하지 않는다. 백엔드 연결 실패가 그대로 보여야 하기 때문이다.
export function useHealthCheck() {
  const query = useQuery({
    queryKey: ["health"],
    queryFn: ({ signal }) => getHealthStatus(signal),
  });

  return {
    data: query.data ?? null,
    isLoading: query.isPending,
    isError: query.isError,
    error: getErrorMessage(query.error),
    refetch: () => {
      void query.refetch();
    },
  };
}
