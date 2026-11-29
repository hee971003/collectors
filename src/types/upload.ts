export type UploadPurpose = "ITEM" | "SHOWCASE";

// POST /uploads/presign 요청·응답. 저장소가 바뀌어도 유지되는 계약이다(PRD 6.3).
export type PresignRequest = {
  purpose: UploadPurpose;
  contentType: string;
  sizeBytes: number;
};

export type PresignResponse = {
  uploadUrl: string;
  objectKey: string;
  expiresAt: string;
  requiredHeaders: Record<string, string>;
};
