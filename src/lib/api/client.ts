import { ApiError } from "@/lib/api/errors";
import { env } from "@/lib/env";
import type { ApiResponse } from "@/types/api";

// 응답이 오지 않는 백엔드에서 화면이 무한 대기하지 않도록 두는 제한 시간
const REQUEST_TIMEOUT_MS = 10_000;

// 서버 응답이 ApiResponse 형식인지 unknown 값으로 검사한다.
function isApiResponse(value: unknown): value is ApiResponse<unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    "success" in value &&
    typeof value.success === "boolean" &&
    "data" in value &&
    "error" in value
  );
}

// 백엔드를 호출하고 ApiResponse의 data만 꺼내 반환한다. 실패 시 ApiError를 던진다.
export async function apiRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  if (init.body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  // 호출자가 취소 신호를 넘기면 제한 시간과 함께 적용한다.
  const timeoutSignal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  const signal = init.signal
    ? AbortSignal.any([init.signal, timeoutSignal])
    : timeoutSignal;

  let response: Response;
  try {
    response = await fetch(`${env.apiBaseUrl}${path}`, { ...init, headers, signal });
  } catch {
    if (timeoutSignal.aborted) {
      throw new ApiError(0, "TIMEOUT", "서버 응답 시간이 초과되었습니다.");
    }
    // 네트워크 단절, CORS, 서버 미실행 등 응답 자체가 없는 경우
    throw new ApiError(0, "NETWORK_ERROR", "서버에 연결할 수 없습니다.");
  }

  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    // JSON이 아닌 응답은 아래 형식 검사에서 처리한다.
    body = null;
  }

  if (!isApiResponse(body)) {
    throw new ApiError(
      response.status,
      "INVALID_RESPONSE",
      "서버 응답 형식이 올바르지 않습니다.",
    );
  }

  if (!response.ok || !body.success) {
    throw new ApiError(
      response.status,
      body.error?.code ?? "UNKNOWN_ERROR",
      body.error?.message ?? "요청 처리 중 오류가 발생했습니다.",
    );
  }

  return body.data as T;
}
