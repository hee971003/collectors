// 이미지 업로드 규칙. 서버도 형식·크기·개수를 다시 검증한다(클라이언트 검증은 편의).
export const IMAGE_RULES = {
  item: { maxCount: 5, maxBytes: 5 * 1024 * 1024 },
  showcase: { maxCount: 5, maxBytes: 10 * 1024 * 1024 },
  mimeTypes: ["image/jpeg", "image/png", "image/webp"],
} as const;

// 파일 선택 단계의 검증(업로드 전). 문제가 없으면 null, 있으면 안내 문구를 반환한다.
export function validateImageFile(file: File, purpose: "item" | "showcase"): string | null {
  if (!(IMAGE_RULES.mimeTypes as readonly string[]).includes(file.type)) {
    return "JPG, PNG, WebP 형식만 올릴 수 있어요.";
  }
  if (file.size > IMAGE_RULES[purpose].maxBytes) {
    return `이미지는 ${IMAGE_RULES[purpose].maxBytes / 1024 / 1024}MB 이하만 올릴 수 있어요.`;
  }
  return null;
}
