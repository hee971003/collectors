import { z } from "zod";

// 채팅 전송 전 검사. 도배 방지(빈도·중복)는 서버가 판정한다.
export const chatMessageSchema = z.object({
  content: z.string().trim().min(1, "메시지를 입력해 주세요.").max(300, "메시지는 300자 이하로 입력해 주세요."),
});

export type ChatMessageValues = z.output<typeof chatMessageSchema>;
