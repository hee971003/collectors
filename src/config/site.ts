import {
  Bell,
  FolderHeart,
  Flag,
  House,
  LayoutGrid,
  type LucideIcon,
  MessageCircle,
  Megaphone,
  MessagesSquare,
  Package,
  Sparkles,
  UserRound,
  Users,
  Wallet,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

// 사이드바 영역. 서버 컴포넌트가 아이콘(함수)이 든 메뉴를 클라이언트로 직접 넘길 수 없어서
// 레이아웃은 영역 키만 넘기고, 클라이언트 컴포넌트가 getSidebarGroups로 메뉴를 찾는다.
export type SidebarArea = "my" | "admin";

// 사이트 전역 설정. 서비스명 '콜렉터즈'의 상표 충돌은 PRD 오픈 이슈 3번에서 확인한다.
// 특정 IP 명칭을 쓰지 않는다(PRD 9절).
export const siteConfig = {
  name: "콜렉터즈",
  description: "모으는 물건을 기록하고 쓴 돈을 한눈에 확인하며, 같은 취향의 사람들과 소식·작품·대화를 나누는 수집가 서비스",
  // 비공식 고지(F080). 홈과 푸터에 상시 표시한다.
  disclaimer:
    "본 서비스는 개인이 만든 비공식 프로젝트이며, 어떤 원작·브랜드·권리자와도 관련이 없습니다. 상표와 저작물은 각 권리자에게 귀속됩니다.",
  // 헤더(데스크톱/모바일 메뉴)에 노출되는 최상위 메뉴
  navItems: [
    { href: "/", label: "홈", icon: House },
    { href: "/notices", label: "공지", icon: Bell },
    { href: "/gallery", label: "자랑방", icon: Sparkles },
    { href: "/community", label: "커뮤니티", icon: MessagesSquare },
    { href: "/chat", label: "채팅", icon: MessageCircle },
  ] satisfies NavItem[],
  // 푸터의 약관·방침 링크(F081)
  legalLinks: [
    { href: "/legal/terms", label: "이용약관" },
    { href: "/legal/privacy", label: "개인정보처리방침" },
    { href: "/legal/copyright", label: "저작권 안내" },
  ],
  // "내 영역"(/my/*) 사이드바. 모바일에서는 헤더 시트에도 함께 표시된다.
  mySidebarGroups: [
    {
      label: "내 영역",
      items: [
        { href: "/my/collection", label: "수집 기록", icon: Package },
        { href: "/my/collection/manage", label: "컬렉션 관리", icon: FolderHeart },
        { href: "/my/ledger", label: "가계부", icon: Wallet },
        { href: "/my/profile", label: "프로필", icon: UserRound },
      ],
    },
  ] satisfies NavGroup[],
  // 관리자(/admin/*) 사이드바. 관리자 화면은 M4에서 만든다.
  adminSidebarGroups: [
    {
      label: "관리자",
      items: [
        { href: "/admin/reports", label: "신고", icon: Flag },
        { href: "/admin/notices", label: "공지·제보", icon: Megaphone },
        { href: "/admin/users", label: "회원", icon: Users },
        { href: "/admin/categories", label: "카테고리", icon: LayoutGrid },
      ],
    },
  ] satisfies NavGroup[],
  // 페이지가 없는 구역 경로의 브레드크럼 이름. 링크 없이 글자로만 보여 준다.
  breadcrumbSections: {
    "/my": "내 영역",
    "/admin": "관리자",
    "/legal": "약관·정책",
  } as Record<string, string>,
};

// 영역 키에 해당하는 사이드바 메뉴 그룹을 반환한다.
export function getSidebarGroups(area: SidebarArea): NavGroup[] {
  return area === "admin" ? siteConfig.adminSidebarGroups : siteConfig.mySidebarGroups;
}
