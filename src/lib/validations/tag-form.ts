import { z } from "zod";
import { colorSchema, emojiSchema } from "@/lib/validations/collection-form";

export const tagFormSchema = z.object({
  name: z.string().trim().min(1, "이름은 1~30자로 입력해 주세요.").max(30, "이름은 1~30자로 입력해 주세요."),
  emoji: emojiSchema,
  color: colorSchema,
});

export type TagFormInput = z.input<typeof tagFormSchema>;
export type TagFormValues = z.output<typeof tagFormSchema>;
