export type ReportTargetType = "POST" | "COMMENT" | "SHOWCASE" | "CHAT_MESSAGE" | "USER";
export type ReportReason =
  | "SPAM"
  | "ABUSE"
  | "ILLEGAL"
  | "COPYRIGHT"
  | "COUNTERFEIT_TRADE"
  | "PRIVACY"
  | "OTHER";
export type ReportStatus = "PENDING" | "RESOLVED" | "REJECTED";
export type ReportResolution = "NONE" | "HIDDEN" | "DELETED" | "USER_SUSPENDED";

export type Report = {
  id: number;
  reporterId: number;
  targetType: ReportTargetType;
  targetId: number;
  reason: ReportReason;
  detail: string | null;
  status: ReportStatus;
  resolution: ReportResolution;
  resolvedBy: number | null;
  resolvedAt: string | null;
  resolutionNote: string | null;
  createdAt: string;
  updatedAt: string;
};
