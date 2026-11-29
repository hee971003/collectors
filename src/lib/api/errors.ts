// API 호출 실패를 나타내는 커스텀 에러. 서버의 error.code / error.message를 담는다.
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

const UNKNOWN_ERROR_MESSAGE = "알 수 없는 오류가 발생했습니다.";

// 쿼리 에러를 화면에 보여 줄 문구로 바꾼다. 에러가 없으면 null을 반환한다.
export function getErrorMessage(error: unknown): string | null {
  if (error === null || error === undefined) {
    return null;
  }
  return error instanceof ApiError ? error.message : UNKNOWN_ERROR_MESSAGE;
}
