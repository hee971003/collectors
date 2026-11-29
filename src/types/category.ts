// 카테고리(대분류). 관리자가 관리하며 삭제 없이 비활성화만 한다.
export type Category = {
  id: number;
  slug: string; // URL용 식별자(영문 소문자·하이픈, 변경 불가)
  name: string;
  emoji: string | null;
  sortOrder: number;
  active: boolean; // false면 신규 등록 불가, 기존 데이터는 유지
};
