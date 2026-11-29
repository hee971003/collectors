import { z } from "zod";

export const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

// 빈 문자열은 null로 바꿔 선택 입력을 통일한다.
export const emptyToNull = (value: string | null): string | null => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
};

// 선택 입력 문자열: trim 후 최대 길이를 검사하고 빈 값은 null로 만든다.
export const optionalText = (max: number) =>
  z.string().trim().max(max).nullable().transform(emptyToNull);

// 오늘 날짜를 YYYY-MM-DD로 만든다. Date 변환 시 시간대 밀림을 피하려고 로컬 값을 직접 조합한다.
export function getTodayString(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

// 필수 약관·저작권 동의 같은 "반드시 true" 체크박스
export const requiredCheck = (message: string) =>
  z.boolean().refine((value) => value, message);
