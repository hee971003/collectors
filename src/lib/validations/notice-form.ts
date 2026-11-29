import { z } from "zod";
import { DATE_PATTERN, emptyToNull, optionalText } from "@/lib/validations/common";

const LINK_MESSAGE = "http 또는 https 주소를 입력해 주세요.";

// 선택 입력 날짜(YYYY-MM-DD). 빈 값은 null이다.
const optionalDate = z
  .string()
  .nullable()
  .transform(emptyToNull)
  .refine((value) => value === null || DATE_PATTERN.test(value), "날짜는 YYYY-MM-DD 형식으로 입력해 주세요.");

// 외부 링크는 http·https만 허용한다. 서버도 같은 규칙으로 다시 검사한다.
function isHttpUrl(value: string): boolean {
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

// 공지 제보 폼. 관리자 공지 작성 폼도 같은 필드를 쓴다.
export const noticeFormSchema = z
  .object({
    title: z.string().trim().min(1, "제목을 입력해 주세요.").max(100, "제목은 100자 이하로 입력해 주세요."),
    body: z.string().trim().min(1, "내용을 입력해 주세요.").max(3000, "내용은 3,000자 이하로 입력해 주세요."),
    categoryId: z.number().nullable(),
    collectionTag: optionalText(30),
    eventStartDate: optionalDate,
    eventEndDate: optionalDate,
    linkUrl: z
      .string()
      .trim()
      .max(500, LINK_MESSAGE)
      .nullable()
      .transform(emptyToNull)
      .refine((value) => value === null || isHttpUrl(value), LINK_MESSAGE),
  })
  .superRefine((value, ctx) => {
    if (
      value.eventStartDate !== null &&
      value.eventEndDate !== null &&
      value.eventEndDate < value.eventStartDate
    ) {
      ctx.addIssue({ code: "custom", path: ["eventEndDate"], message: "종료일은 시작일 이후여야 해요." });
    }
  });

export type NoticeFormInput = z.input<typeof noticeFormSchema>;
export type NoticeFormValues = z.output<typeof noticeFormSchema>;
