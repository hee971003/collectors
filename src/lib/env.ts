const DEFAULT_API_BASE_URL = "http://localhost:8088";

// 값이 없거나 공백뿐이면 기본값을 쓰고, 끝의 슬래시는 제거한다.
function resolveApiBaseUrl(value: string | undefined): string {
  const trimmed = value?.trim() ?? "";
  if (trimmed === "") {
    return DEFAULT_API_BASE_URL;
  }
  return trimmed.replace(/\/+$/, "");
}

// NEXT_PUBLIC_ 변수는 빌드 시 클라이언트 번들에 포함되므로 민감한 값을 넣지 않는다.
export const env = {
  apiBaseUrl: resolveApiBaseUrl(process.env.NEXT_PUBLIC_API_BASE_URL),
} as const;
