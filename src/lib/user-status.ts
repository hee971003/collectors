import type { UserStatus } from "@/types/legacy-user";

type StatusMeta = {
  label: string;
  variant: "default" | "secondary" | "outline";
};

const STATUS_META: Record<UserStatus, StatusMeta> = {
  ACTIVE: { label: "활성", variant: "default" },
  PENDING: { label: "대기", variant: "secondary" },
  INACTIVE: { label: "비활성", variant: "outline" },
};

// 상태를 화면 문구와 Badge 스타일로 바꾼다. 백엔드가 상태를 주지 않으면(undefined, null) "-"로 표시한다.
export function getUserStatusMeta(status: UserStatus | null | undefined): StatusMeta {
  if (status === undefined || status === null) {
    return { label: "-", variant: "outline" };
  }
  return STATUS_META[status];
}
