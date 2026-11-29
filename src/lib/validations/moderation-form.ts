import { z } from "zod";

const REASON_MESSAGE = "사유를 입력해 주세요.";

// 관리자 조치 사유(정지·반려·숨김)는 필수다.
const reasonSchema = z.string().trim().min(1, REASON_MESSAGE).max(200, "사유는 200자 이하로 입력해 주세요.");

// until이 null이면 무기한 정지다.
export const suspensionFormSchema = z.object({
  reason: reasonSchema,
  until: z.string().nullable(),
});

export const rejectFormSchema = z.object({
  reason: reasonSchema,
});

export type SuspensionFormValues = z.output<typeof suspensionFormSchema>;
export type RejectFormValues = z.output<typeof rejectFormSchema>;
