import { useMediaQuery } from "usehooks-ts"

const MOBILE_BREAKPOINT = 768

// shadcn Sidebar가 모바일 여부를 판별할 때 쓰는 훅. 구현은 usehooks-ts로 통일했다.
// 서버 렌더 값은 false(데스크톱)이고, 클라이언트에서 실제 폭을 구독한다.
export function useIsMobile() {
  return useMediaQuery(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`, {
    initializeWithValue: false,
  })
}
