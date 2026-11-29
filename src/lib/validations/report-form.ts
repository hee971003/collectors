import { z } from "zod";
import type { ReportReason } from "@/types/report";
import { optionalText } from "@/lib/validations/common";

// ReportReason 타입과 내용이 같아야 한다. satisfies가 잘못된 값을 잡아 준다.
export const REPORT_REASONS = [
  "SPAM",
  "ABUSE",
  "ILLEGAL",
  "COPYRIGHT",
  "COUNTERFEIT_TRADE",
  "PRIVACY",
  "OTHER",
] as const satisfies readonly ReportReason[];

export const reportFormSchema = z.object({
  reason: z.enum(REPORT_REASONS, "신고 사유를 선택해 주세요."),
  detail: optionalText(500),
});

export type ReportFormInput = z.input<typeof reportFormSchema>;
export type ReportFormValues = z.output<typeof reportFormSchema>;
