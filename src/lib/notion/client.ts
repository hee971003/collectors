import "server-only";

// Notion REST API 호출 래퍼. 토큰은 서버에서만 읽고, 429 재시도와 타임아웃을 처리한다.
// 공식 SDK 대신 fetch를 쓰는 이유: 읽기 전용 엔드포인트 두 개만 쓰고, 재시도·타임아웃을 직접 통제하기 위해서다.
const NOTION_BASE_URL = "https://api.notion.com";
// Notion-Version은 문서(2026-03-11)에서 확인한 값이다. data source 기반 쿼리를 쓴다.
const NOTION_VERSION = "2026-03-11";
const REQUEST_TIMEOUT_MS = 10_000;
const MAX_RETRIES = 3;
// 페이지 렌더링을 오래 붙잡지 않도록 Retry-After가 이보다 길면 재시도하지 않고 실패시킨다.
const MAX_RETRY_WAIT_SECONDS = 10;

export class NotionApiError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = "NotionApiError";
    this.status = status;
    this.code = code;
  }
}

type NotionRequestInit = {
  method: "GET" | "POST";
  apiKey: string;
  body?: unknown;
  signal?: AbortSignal;
};

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// 429·529는 항상, 5xx는 읽기 전용 호출이므로 함께 재시도한다.
function isRetryableStatus(status: number): boolean {
  return status === 429 || status === 529 || status === 500 || status === 502 || status === 503 || status === 504;
}

// Retry-After(초)를 우선하고, 없으면 지수 백오프 + 지터를 쓴다. 대기 시간이 너무 길면 null.
function resolveWaitMs(response: Response, attempt: number): number | null {
  const retryAfter = Number(response.headers.get("retry-after"));
  const seconds = Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter : 2 ** attempt;
  if (seconds > MAX_RETRY_WAIT_SECONDS) {
    return null;
  }
  return seconds * 1000 + Math.random() * 250;
}

async function readErrorBody(response: Response): Promise<{ code: string; message: string }> {
  try {
    const json: unknown = await response.json();
    if (typeof json === "object" && json !== null) {
      const { code, message } = json as { code?: unknown; message?: unknown };
      return {
        code: typeof code === "string" ? code : "unknown",
        message: typeof message === "string" ? message : "Notion API 오류",
      };
    }
  } catch {
    // 본문이 JSON이 아니면 기본값을 쓴다.
  }
  return { code: "unknown", message: "Notion API 오류" };
}

export async function notionRequest(path: string, init: NotionRequestInit): Promise<unknown> {
  for (let attempt = 0; ; attempt += 1) {
    const timeoutSignal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
    const signal = init.signal ? AbortSignal.any([init.signal, timeoutSignal]) : timeoutSignal;

    let response: Response;
    try {
      response = await fetch(`${NOTION_BASE_URL}${path}`, {
        method: init.method,
        headers: {
          Authorization: `Bearer ${init.apiKey}`,
          "Notion-Version": NOTION_VERSION,
          "Content-Type": "application/json",
        },
        body: init.body === undefined ? undefined : JSON.stringify(init.body),
        signal,
      });
    } catch (cause) {
      const isTimeout = cause instanceof DOMException && cause.name === "TimeoutError";
      // 타임아웃은 재시도하지 않는다. 재시도하면 최악의 대기 시간이 수십 초로 늘어나 화면이 오래 멈춘다.
      if (!isTimeout && attempt < MAX_RETRIES && !init.signal?.aborted) {
        await sleep(2 ** attempt * 500);
        continue;
      }
      throw new NotionApiError(0, isTimeout ? "TIMEOUT" : "NETWORK_ERROR", "Notion에 연결하지 못했습니다.");
    }

    if (response.ok) {
      return response.json();
    }

    if (isRetryableStatus(response.status) && attempt < MAX_RETRIES) {
      const waitMs = resolveWaitMs(response, attempt);
      if (waitMs !== null) {
        // 다음 요청 전에 이번 응답 본문을 버려 연결을 정리한다.
        await response.body?.cancel();
        await sleep(waitMs);
        continue;
      }
    }

    const { code, message } = await readErrorBody(response);
    // 404 object_not_found는 대개 통합(integration)에 DB를 공유하지 않아서 생긴다.
    const hint = response.status === 404 ? " (Notion 데이터베이스를 통합에 공유했는지 확인하세요.)" : "";
    throw new NotionApiError(response.status, code, `${message}${hint}`);
  }
}
