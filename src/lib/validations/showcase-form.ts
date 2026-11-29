import { z } from "zod";
import { optionalText, requiredCheck } from "@/lib/validations/common";
import { IMAGE_RULES } from "@/lib/validations/image-rules";

export const showcaseFormSchema = z.object({
  title: z.string().trim().min(1, "제목을 입력해 주세요.").max(100, "제목은 100자 이하로 입력해 주세요."),
  description: optionalText(1000),
  categoryId: z.number("카테고리를 선택해 주세요."),
  images: z
    .array(z.object({ objectKey: z.string().min(1), sortOrder: z.number().int().min(0) }))
    .min(1, "이미지를 1장 이상 올려 주세요.")
    .max(IMAGE_RULES.showcase.maxCount, "이미지는 최대 5장까지 올릴 수 있어요."),
  // 직접 만든 작품이라는 동의. 서버가 동의 시각을 함께 기록한다.
  agreeOwnWork: requiredCheck("직접 만든 작품임에 동의해 주세요."),
});

export type ShowcaseFormInput = z.input<typeof showcaseFormSchema>;
export type ShowcaseFormValues = z.output<typeof showcaseFormSchema>;
