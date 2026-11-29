export type ItemStatus = "OWNED" | "WISHLIST" | "PREORDER";
export type Authenticity = "GENUINE" | "FAKE" | "UNKNOWN";

export type ItemImage = {
  id: number;
  url: string; // 서명 조회 URL(만료됨). 화면에서 캐시하지 않는다
  sortOrder: number; // 0이 대표 이미지
};

// 수집품. 카테고리는 필수, 컬렉션은 선택(같은 카테고리만 허용)이다.
export type Item = {
  id: number;
  categoryId: number;
  collectionId: number | null;
  name: string;
  status: ItemStatus;
  authenticity: Authenticity;
  authenticityNote: string | null;
  price: number | null;
  quantity: number;
  purchasedAt: string | null; // YYYY-MM-DD
  store: string | null;
  memo: string | null;
  images: ItemImage[];
  createdAt: string;
  updatedAt: string;
};
