# 컴포넌트 가이드

이 문서는 컴포넌트 인벤토리, 계층 규칙, 설치 우선순위, 라이브러리 선택 이유를 정리합니다.

## 1. 컴포넌트 인벤토리

| 분류 | 항목 | 위치 |
|---|---|---|
| 레이아웃 | SiteHeader, MobileNav, AppShell, AppSidebar, AppTopbar, SiteFooter, PublicShell, Container, PageContainer | `components/layout` |
| 기반 | Logo, PageHeader, ThemeProvider, FallbackNotice, DataPagination, StatCard | `components/common` |
| 입력 | Button, Input, Textarea, Select, Checkbox, Switch, Label, Field | `components/ui` |
| 데이터 표시 | Card, Badge, Avatar, Table, Tabs, Skeleton, Separator, Chart | `components/ui` |
| 피드백 | Alert, Sonner(토스트), Dialog, Tooltip | `components/ui` |
| 탐색·오버레이 | Breadcrumb, Pagination, DropdownMenu, Sheet, Sidebar | `components/ui` |
| 기능(홈) | HomeHero, HomeCategories, HomeFeatureSummary, HomeNoticePreview, HomeShowcasePreview | `components/features` |
| 기능(레거시) | UsersTable, UsersList, DashboardOverview, WeeklyVisitsChart, SettingsForm. 대체 구현(`items-table`, `items-card-list`, `ledger-overview`, `monthly-spending-chart`, `item-form` 등) 완료 후 삭제 (PRD 4.5) | `components/features` |

## 2. 계층 규칙

| 계층 | 위치 | 역할 |
|---|---|---|
| L0 기반 | `components/providers`, `app/globals.css`, `lib/utils.ts` | 전역 Provider, 디자인 토큰, 유틸 |
| L1 ui | `components/ui` | shadcn 원자 컴포넌트. 직접 수정해도 됨 |
| L2 common | `components/common` | 도메인과 무관한 재사용 조합 |
| L3 layout | `components/layout` | 페이지 뼈대(셸, 헤더, 사이드바, 컨테이너) |
| L4 features | `components/features` | 도메인 데이터를 받는 화면 조각 |
| L5 page | `app/**/page.tsx` | 조립만 함 |

- 위 계층만 아래 계층을 import합니다. `ui`는 `common`과 `features`를 모르고, `common`은 `User` 같은 도메인 타입을 모릅니다.
- 데이터는 `features`에서 `hooks`를 통해 가져옵니다. `hooks`는 `lib/api`의 서비스 함수를 감쌉니다.

## 3. shadcn/ui 설치 우선순위

| 우선순위 | 컴포넌트 | 상태 |
|---|---|---|
| P0 | button, input, textarea, label, field, card, badge, separator, skeleton, alert, dialog, sheet, dropdown-menu, select, checkbox, switch, tabs, table, avatar, tooltip | 설치됨 |
| P0 | sidebar, breadcrumb, sonner, chart, pagination | 설치됨 |
| P1 | popover, radio-group, accordion, scroll-area, command, calendar, collapsible | 필요할 때 설치 |
| P2 | carousel, navigation-menu, hover-card, context-menu, resizable, drawer | 요청 시 설치 |

설치 명령: `npx shadcn@latest add <component>`

## 4. 라이브러리 선택

| 용도 | 라이브러리 | 이유 |
|---|---|---|
| 서버 데이터 조회 | TanStack Query v5 | 캐시, 재시도, 취소 신호, `refetch`를 직접 만들지 않음 |
| 테이블 로직 | TanStack Table v8 | 정렬, 전역 필터, 페이지 나누기. shadcn 데이터 테이블 패턴과 맞음 |
| 유틸 훅 | usehooks-ts | 디바운스, 미디어 쿼리, localStorage를 한 패키지로 통일 |
| 사이드바 | shadcn Sidebar | 모바일 시트, 접기 아이콘 모드, ⌘B 단축키 내장 |
| 차트 | shadcn chart (Recharts) | 테마 색을 따르고 툴팁 등 접근성을 제공 |
| 토스트 | sonner | shadcn 기본 토스트 |
| 폼 | React Hook Form + Zod | 검증 규칙을 스키마로 재사용 |
| 전역 상태 | Zustand | 가볍고 hydration 문제가 적음 |
| 테마 | next-themes | 다크 고정(`forcedTheme="dark"`)과 SSR 깜빡임 방지 |

직접 유지하는 것: `apiRequest`와 `ApiError`. ApiResponse 언랩과 시간 초과 처리는 백엔드 규약에 맞춘 코드라서 범용 HTTP 라이브러리로 바꿔도 이득이 적습니다.

## 5. 백엔드 미연결 대응

- 읽기 화면(가계부 등)은 `useFallbackQuery`로 실패 시 `lib/mock` 샘플을 표시하고, `FallbackNotice`에 "샘플 데이터" 배지와 "다시 시도"를 보여 줍니다. 쓰기·인증·채팅은 폴백하지 않습니다(PRD F082).
- 홈의 공지·자랑 미리보기는 백엔드 연동 전까지 정적 샘플이며 "샘플" 배지를 붙입니다.
- 헬스체크는 샘플로 대체하지 않고 오류를 그대로 보여 줍니다.
- 요청은 10초 뒤 시간 초과로 끝납니다.
