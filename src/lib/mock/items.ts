import type { Item } from "@/types/item";

// 백엔드 미연결 시 보여 주는 샘플 수집품. 이름은 중립 표현만 쓰고 이미지는 없다.
// 정품·가품·미확인, 컬렉션 없음 사례를 모두 포함하며 lib/mock/ledger.ts 집계와 일치한다.
export const SAMPLE_ITEMS: Item[] = [
  {
    id: 1, categoryId: 1, collectionId: 1, name: "수집품 1", status: "OWNED", authenticity: "GENUINE",
    authenticityNote: null, price: 15000, quantity: 1, purchasedAt: "2026-08-12", store: "매장 1", memo: null,
    images: [], createdAt: "2026-08-12T09:00:00Z", updatedAt: "2026-08-12T09:00:00Z",
  },
  {
    id: 2, categoryId: 1, collectionId: 1, name: "수집품 2", status: "OWNED", authenticity: "GENUINE",
    authenticityNote: null, price: 8000, quantity: 2, purchasedAt: "2026-09-03", store: "매장 2", memo: "샘플 메모",
    images: [], createdAt: "2026-09-03T09:00:00Z", updatedAt: "2026-09-03T09:00:00Z",
  },
  {
    id: 3, categoryId: 1, collectionId: 1, name: "수집품 3", status: "OWNED", authenticity: "FAKE",
    authenticityNote: "샘플 근거 메모", price: 30000, quantity: 1, purchasedAt: "2026-10-21", store: null, memo: null,
    images: [], createdAt: "2026-10-21T09:00:00Z", updatedAt: "2026-10-21T09:00:00Z",
  },
  {
    id: 4, categoryId: 1, collectionId: 1, name: "수집품 4", status: "WISHLIST", authenticity: "UNKNOWN",
    authenticityNote: null, price: 42000, quantity: 1, purchasedAt: null, store: null, memo: null,
    images: [], createdAt: "2026-10-25T09:00:00Z", updatedAt: "2026-10-25T09:00:00Z",
  },
  {
    id: 5, categoryId: 2, collectionId: 2, name: "수집품 5", status: "OWNED", authenticity: "GENUINE",
    authenticityNote: null, price: 22000, quantity: 1, purchasedAt: "2026-10-30", store: "매장 1", memo: null,
    images: [], createdAt: "2026-10-30T09:00:00Z", updatedAt: "2026-10-30T09:00:00Z",
  },
  {
    id: 6, categoryId: 2, collectionId: 2, name: "수집품 6", status: "OWNED", authenticity: "UNKNOWN",
    authenticityNote: null, price: 16000, quantity: 1, purchasedAt: "2026-11-08", store: "온라인 몰", memo: null,
    images: [], createdAt: "2026-11-08T09:00:00Z", updatedAt: "2026-11-08T09:00:00Z",
  },
  {
    id: 7, categoryId: 2, collectionId: 2, name: "수집품 7", status: "PREORDER", authenticity: "UNKNOWN",
    authenticityNote: null, price: 48000, quantity: 1, purchasedAt: null, store: "온라인 몰", memo: null,
    images: [], createdAt: "2026-11-15T09:00:00Z", updatedAt: "2026-11-15T09:00:00Z",
  },
  {
    id: 8, categoryId: 3, collectionId: null, name: "수집품 8", status: "WISHLIST", authenticity: "UNKNOWN",
    authenticityNote: null, price: null, quantity: 1, purchasedAt: null, store: null, memo: null,
    images: [], createdAt: "2026-11-20T09:00:00Z", updatedAt: "2026-11-20T09:00:00Z",
  },
  {
    id: 9, categoryId: 3, collectionId: null, name: "수집품 9", status: "OWNED", authenticity: "GENUINE",
    authenticityNote: null, price: 7000, quantity: 1, purchasedAt: "2026-11-12", store: "매장 2", memo: null,
    images: [], createdAt: "2026-11-12T09:00:00Z", updatedAt: "2026-11-12T09:00:00Z",
  },
];
