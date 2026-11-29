import { z } from "zod";
import {
  DATE_PATTERN,
  emptyToNull,
  getTodayString,
  optionalText,
} from "@/lib/validations/common";
import { IMAGE_RULES } from "@/lib/validations/image-rules";

const PRICE_MESSAGE = "금액은 0원 이상 정수로 입력해 주세요.";
const QUANTITY_MESSAGE = "수량은 1~999 사이로 입력해 주세요.";

export const itemFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "수집품 이름을 입력해 주세요.")
      .max(100, "이름은 100자 이하로 입력해 주세요."),
    categoryId: z.number("카테고리를 선택해 주세요."),
    // 카테고리를 바꾸면 화면에서 null로 초기화한다.
    collectionId: z.number().nullable(),
    status: z.enum(["OWNED", "WISHLIST", "PREORDER"], "상태를 선택해 주세요."),
    authenticity: z.enum(["GENUINE", "FAKE", "UNKNOWN"], "정품·가품 여부를 선택해 주세요."),
    authenticityNote: optionalText(300),
    price: z
      .number(PRICE_MESSAGE)
      .int(PRICE_MESSAGE)
      .min(0, PRICE_MESSAGE)
      .max(100_000_000, "금액은 1억 원 이하로 입력해 주세요.")
      .nullable(),
    quantity: z
      .number(QUANTITY_MESSAGE)
      .int(QUANTITY_MESSAGE)
      .min(1, QUANTITY_MESSAGE)
      .max(999, QUANTITY_MESSAGE),
    purchasedAt: z.string().nullable().transform(emptyToNull),
    store: optionalText(50),
    memo: optionalText(500),
    images: z
      .array(z.object({ objectKey: z.string().min(1), sortOrder: z.number().int().min(0) }))
      .max(IMAGE_RULES.item.maxCount, "이미지는 최대 5장까지 올릴 수 있어요."),
  })
  .superRefine((value, ctx) => {
    // 상태별 조건부 필수값: 보유·예약은 금액, 보유는 구매일이 있어야 집계가 누락되지 않는다.
    if (value.status !== "WISHLIST" && value.price === null) {
      ctx.addIssue({ code: "custom", path: ["price"], message: "보유·예약 수집품은 금액을 입력해 주세요." });
    }
    if (value.status === "OWNED" && value.purchasedAt === null) {
      ctx.addIssue({ code: "custom", path: ["purchasedAt"], message: "보유 수집품은 구매일을 입력해 주세요." });
    }
    if (value.purchasedAt !== null) {
      if (!DATE_PATTERN.test(value.purchasedAt)) {
        ctx.addIssue({ code: "custom", path: ["purchasedAt"], message: "구매일은 YYYY-MM-DD 형식으로 입력해 주세요." });
      } else if (value.status === "OWNED" && value.purchasedAt > getTodayString()) {
        ctx.addIssue({ code: "custom", path: ["purchasedAt"], message: "구매일은 오늘 이전이어야 해요." });
      }
    }
    // 가품을 위시·예약 대상으로 등록하지 못하게 정품 여부는 보유일 때만 지정할 수 있다.
    if (value.status !== "OWNED" && value.authenticity !== "UNKNOWN") {
      ctx.addIssue({ code: "custom", path: ["authenticity"], message: "위시·예약 상태에서는 정품·가품을 지정할 수 없어요." });
    }
  });

export type ItemFormInput = z.input<typeof itemFormSchema>;
export type ItemFormValues = z.output<typeof itemFormSchema>;
