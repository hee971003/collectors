import { z } from "zod";

export const postFormSchema = z.object({
  title: z.string().trim().min(1, "제목을 입력해 주세요.").max(100, "제목은 100자 이하로 입력해 주세요."),
  body: z.string().trim().min(1, "내용을 입력해 주세요.").max(5000, "내용은 5,000자 이하로 입력해 주세요."),
});

// 글·자랑 공용 댓글
export const commentFormSchema = z.object({
  body: z.string().trim().min(1, "댓글을 입력해 주세요.").max(500, "댓글은 500자 이하로 입력해 주세요."),
});

export type PostFormValues = z.output<typeof postFormSchema>;
export type CommentFormValues = z.output<typeof commentFormSchema>;
