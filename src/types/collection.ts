// 팔레트 키. 임의 HEX 대신 키만 허용하며, 실제 색상 값은 globals.css 토큰으로 정의한다.
// 다크 배경 기준 12색 값은 PRD 오픈 이슈 14번 검증 후 정한다.
export type ColorKey =
  | "rose"
  | "orange"
  | "amber"
  | "lime"
  | "emerald"
  | "teal"
  | "sky"
  | "blue"
  | "violet"
  | "pink"
  | "slate"
  | "stone";

// 사용자 정의 컬렉션(IP·브랜드 등). 반드시 한 카테고리에 속한다.
export type Collection = {
  id: number;
  categoryId: number;
  name: string;
  emoji: string | null;
  color: ColorKey;
  description: string | null;
  itemCount: number;
  ownedSpent: number;
  createdAt: string;
  updatedAt: string;
};

// F007(태그·캐릭터 관리)용 보류 타입. MVP 화면에는 노출하지 않는다.
export type Tag = {
  id: number;
  collectionId: number;
  name: string;
  emoji: string | null;
  color: ColorKey;
  itemCount: number;
};
