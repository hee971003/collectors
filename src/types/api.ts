// 백엔드(Spring Boot) 공통 응답 형식과 동일하게 유지한다.
export type ApiFieldError = {
  field: string;
  message: string;
};

export type ApiErrorBody = {
  code: string;
  message: string;
  // 필드별 검증 오류(선택 확장). 백엔드 형식 확정 전까지의 가정이다(PRD 6.8, 확인필요).
  details?: ApiFieldError[];
};

export type ApiResponse<T> = {
  success: boolean;
  data: T | null;
  error: ApiErrorBody | null;
};

// 목록 응답. data에 담겨 온다(채팅 이력만 커서 방식이라 별도 타입을 쓴다).
export type PageResponse<T> = {
  items: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
};
