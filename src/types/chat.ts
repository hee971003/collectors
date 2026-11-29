export type ChatSender = {
  id: number;
  nickname: string;
  avatarUrl: string | null;
};

// 카테고리당 공개 방 1개
export type ChatRoom = {
  id: number;
  categoryId: number;
  name: string;
  active: boolean;
  lastMessageAt: string | null;
};

// 이력 조회(GET /chat/rooms/{roomId}/messages)가 주는 메시지 한 건
export type ChatMessage = {
  id: number;
  roomId: number;
  sender: ChatSender;
  content: string;
  status: "ACTIVE" | "HIDDEN";
  createdAt: string;
};

// 이력은 커서 방식이라 PageResponse를 쓰지 않는다.
export type ChatHistory = {
  items: ChatMessage[];
  hasMore: boolean;
};

// STOMP 구독으로 받는 이벤트
export type ChatEvent =
  | {
      type: "MESSAGE";
      id: number;
      roomId: number;
      clientMsgId: string | null;
      sender: ChatSender;
      content: string;
      createdAt: string;
    }
  | { type: "DELETED"; id: number; roomId: number };
