import { z } from "zod";
import { emptyToNull, optionalText } from "@/lib/validations/common";
import { COLOR_KEYS } from "@/lib/validations/color-keys";

// 이모지 1개 검사. 글자(grapheme) 단위로 세어 결합 이모지도 1개로 본다.
export function isSingleEmoji(value: string): boolean {
  const segmenter = new Intl.Segmenter("ko", { granularity: "grapheme" });
  const segments = Array.from(segmenter.segment(value));
  return segments.length === 1 && /\p{Extended_Pictographic}/u.test(value);
}

export const emojiSchema = z
  .string()
  .nullable()
  .transform(emptyToNull)
  .refine((value) => value === null || isSingleEmoji(value), "이모지는 1개만 입력할 수 있어요.");

export const colorSchema = z.enum(COLOR_KEYS, "색상을 선택해 주세요.");

// 컬렉션은 반드시 한 카테고리에 속한다(사용자·카테고리 내 이름 중복은 서버가 409로 판정).
export const collectionFormSchema = z.object({
  categoryId: z.number("카테고리를 선택해 주세요."),
  name: z.string().trim().min(1, "이름은 1~30자로 입력해 주세요.").max(30, "이름은 1~30자로 입력해 주세요."),
  emoji: emojiSchema,
  color: colorSchema,
  description: optionalText(200),
});

export type CollectionFormInput = z.input<typeof collectionFormSchema>;
export type CollectionFormValues = z.output<typeof collectionFormSchema>;
