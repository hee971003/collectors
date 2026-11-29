import { z } from "zod";

// 설정 폼 검증 규칙. Select·Checkbox·Switch 같은 비텍스트 입력도 같은 방식으로 검증한다.
export const settingsFormSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(2, "표시 이름은 2자 이상 입력해 주세요.")
    .max(20, "표시 이름은 20자 이하로 입력해 주세요."),
  language: z.enum(["ko", "en"], "언어를 선택해 주세요."),
  notifyByEmail: z.boolean(),
  publicProfile: z.boolean(),
});

export type SettingsFormValues = z.infer<typeof settingsFormSchema>;
