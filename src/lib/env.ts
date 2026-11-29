const DEFAULT_API_BASE_URL = "http://localhost:8088";

// 값이 없거나 공백뿐이면 기본값을 쓰고, 끝의 슬래시는 제거한다.
function resolveApiBaseUrl(value: string | undefined): string {
  const trimmed = value?.trim() ?? "";
  if (trimmed === "") {
    return DEFAULT_API_BASE_URL;
  }
  return trimmed.replace(/\/+$/, "");
}

export type NotionNoticeConfig = {
  apiKey: string;
  databaseId: string;
};

// 서버 전용 값. NEXT_PUBLIC_ 접두사가 없어 클라이언트 번들에는 들어가지 않는다.
// 키나 DB ID가 비어 있으면 null을 반환하고, 폴백/오류 처리는 호출하는 쪽(lib/notion)이 정한다.
export function getNotionNoticeConfig(): NotionNoticeConfig | null {
  if (typeof window !== "undefined") {
    throw new Error("Notion 설정은 서버에서만 읽을 수 있습니다.");
  }
  const apiKey = process.env.NOTION_API_KEY?.trim() ?? "";
  const databaseId = process.env.NOTION_NOTICE_DATABASE_ID?.trim() ?? "";
  if (apiKey === "" || databaseId === "") {
    return null;
  }
  return { apiKey, databaseId };
}

// NEXT_PUBLIC_ 변수는 빌드 시 클라이언트 번들에 포함되므로 민감한 값을 넣지 않는다.
export const env = {
  apiBaseUrl: resolveApiBaseUrl(process.env.NEXT_PUBLIC_API_BASE_URL),
  // 개발 환경에서만 샘플 폴백을 허용하는 정책의 단일 분기점
  isDevelopment: process.env.NODE_ENV === "development",
} as const;
