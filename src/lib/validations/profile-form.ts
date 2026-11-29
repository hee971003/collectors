import { z } from "zod";
import { optionalText, requiredCheck } from "@/lib/validations/common";

const NICKNAME_MESSAGE = "닉네임은 2~12자의 한글, 영문, 숫자, _만 쓸 수 있어요.";
const RESERVED_NICKNAMES = ["관리자", "운영자", "admin"];

// 대소문자 무시 중복은 서버(409 NICKNAME_TAKEN)가 판정하고, 여기서는 형식과 예약어만 검사한다.
export const nicknameSchema = z
  .string()
  .trim()
  .min(2, NICKNAME_MESSAGE)
  .max(12, NICKNAME_MESSAGE)
  .regex(/^[가-힣a-zA-Z0-9_]+$/, NICKNAME_MESSAGE)
  .refine(
    (value) => !RESERVED_NICKNAMES.includes(value.toLowerCase()),
    "사용할 수 없는 닉네임이에요.",
  );

export const profileFormSchema = z.object({
  nickname: nicknameSchema,
  bio: optionalText(100),
});

// 온보딩: 닉네임과 필수 약관 동의를 한 번에 저장한다(PUT /users/me/onboarding).
export const onboardingFormSchema = z.object({
  nickname: nicknameSchema,
  agreeTerms: requiredCheck("필수 약관에 동의해 주세요."),
  agreePrivacy: requiredCheck("필수 약관에 동의해 주세요."),
});

export type ProfileFormInput = z.input<typeof profileFormSchema>;
export type ProfileFormValues = z.output<typeof profileFormSchema>;
export type OnboardingFormValues = z.output<typeof onboardingFormSchema>;
