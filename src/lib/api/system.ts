import { apiRequest } from "@/lib/api/client";

// 백엔드 헬스 응답: GET /api/v1/health → { status, database, databaseTime }
export type HealthStatus = {
  status: string;
  database?: string;
  databaseTime?: string;
};

// 백엔드 헬스체크. 실서버는 /api/v1 접두사를 쓴다.
export function getHealthStatus(signal?: AbortSignal): Promise<HealthStatus> {
  return apiRequest<HealthStatus>("/api/v1/health", { method: "GET", signal });
}
