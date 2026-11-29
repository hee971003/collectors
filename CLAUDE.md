# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

**콜렉터즈**는 모으는 물건을 기록하고 쓴 돈을 집계하며 수집가끼리 소식·작품·대화를 나누는 서비스입니다. 상세 요구사항은 @/docs/PRD.md를 참고하세요.

## 명령어

```bash
npm install            # 의존성 설치 (Node.js 20.9 이상)
npm run dev            # 개발 서버 (http://localhost:3000, Turbopack)
npm run build          # 프로덕션 빌드 (타입 검사 포함)
npm run start          # 빌드 결과 실행
npm run lint           # ESLint (eslint.config.mjs, next core-web-vitals + typescript)
npx tsc --noEmit       # 타입만 검사 (스크립트 없음)
npx shadcn@latest add <component>   # shadcn/ui 컴포넌트 추가
```

- 테스트 러너는 없습니다. 검증은 `npm run lint`, `npx tsc --noEmit`, `npm run build`, `npm run dev`에서의 직접 확인으로 합니다.
- 백엔드 기본 주소는 `http://localhost:8088`입니다. 바꾸려면 `.env.local`의 `NEXT_PUBLIC_API_BASE_URL`을 수정합니다.

## 필수 참고

- Next.js 16.4.6 / React 19.3입니다. 학습 데이터와 API·컨벤션이 다르므로, 코드를 쓰기 전에 `node_modules/next/dist/docs/`의 관련 가이드를 읽고 deprecation 안내를 따르세요 (`AGENTS.md` 참고).
- `next.config.ts`는 `cacheComponents: true`, `partialPrefetching: true`를 씁니다. 캐싱·프리페치 관련 코드는 이 설정을 전제로 작성합니다.
- Tailwind CSS v4입니다. 설정은 `src/app/globals.css`의 `@theme`에서 하며 `tailwind.config.*`는 만들지 않습니다.
- `@tanstack/react-table`은 v8로 고정입니다. v9는 API가 달라 shadcn 데이터 테이블 패턴과 맞지 않습니다.
- 경로 별칭 `@/*` → `src/*`.

## 아키텍처

### 라우트와 셸

- `app/layout.tsx`는 `html`/`body`와 `Providers`만 둡니다. 헤더·푸터·사이드바는 각 페이지나 하위 `layout.tsx`가 맡습니다.
- 테마는 다크 고정입니다(`ThemeProvider`의 `forcedTheme="dark"`, `<html className="dark">`). 라이트 팔레트와 `ThemeToggle`은 없고 토큰은 `globals.css`에 PRD 4.1 값으로 정의돼 있습니다. PRD의 포인트 색(accent)은 shadcn `--primary`에 연결했습니다.
- 공개 셸: `app/page.tsx`, `login`, `notices`, `gallery`, `community`, `chat`, `legal/*`, `not-found.tsx`, `error.tsx`는 `PublicShell`(헤더 + `<main>` + 푸터)을 직접 씁니다. 사이드바가 없습니다.
- 앱 셸: `app/my/layout.tsx`가 `AppShell`(`components/layout/app-shell.tsx`)에 `area="my"`를 넘깁니다. `AppShell`은 전체 폭 `SiteHeader` 아래에 `SidebarProvider` → `AppSidebar` + `SidebarInset`(`<main>` 역할, 안에 `AppTopbar` 브레드크럼, 본문, `SiteFooter`)을 둡니다. 관리자(`/admin/*`)는 같은 셸에 `area="admin"`으로 만듭니다. 아이콘(함수)이 든 메뉴는 서버→클라이언트 prop으로 넘길 수 없으므로 그룹 대신 영역 키를 넘기고, 클라이언트가 `getSidebarGroups(area)`로 찾습니다.
- 페이지는 `PageContainer`(`components/layout/page-container.tsx`)로 틀을 잡습니다. `div`이므로 `<main>`을 중첩하지 않습니다. 폭은 `Container`의 `size`(sm·md·lg·full)에서 정하며 헤더·푸터도 같은 `Container`를 씁니다.
- 사이드바는 shadcn `Sidebar`(`collapsible="icon"`)이며 헤더 아래 고정은 `className="top-14 h-[calc(100svh-3.5rem)]"`로 맞춥니다. 모바일 시트·접기·⌘B는 라이브러리가 처리합니다. `MobileNav`는 lg(1024px) 미만에서 헤더 메뉴와 사이드바 메뉴를 함께 보여 줍니다.

### 데이터 흐름: 컴포넌트 → 훅 → 서비스 → apiRequest

1. `lib/api/client.ts`의 `apiRequest<T>(path, init)`: 공통 fetch 래퍼. `env.apiBaseUrl`을 붙이고 응답을 `ApiResponse<T>`로 검사해 `data`만 반환합니다. 10초 초과는 `ApiError(0, "TIMEOUT")`, 연결 실패는 `NETWORK_ERROR`.
2. `lib/api/*.ts`: 엔드포인트별 서비스 함수. `signal?: AbortSignal`을 받아 TanStack Query의 취소 신호를 그대로 전달합니다.
3. `hooks/*.ts`: `useQuery`를 감싼 훅.
   - `useFallbackQuery`: 실패하면 `lib/mock`의 `fallbackData`를 쓰고 `isFallback: true`를 줍니다. `useLedgerSummary`와 레거시 `useUsers`(교체 후 삭제 예정)가 사용하며 화면에는 `FallbackNotice`를 띄웁니다. 현재는 401·403·404까지 모두 폴백하므로 PRD 4.6대로 M1에서 `NETWORK_ERROR`·`TIMEOUT`·5xx로 한정해야 합니다.
   - `useHealthCheck`: 샘플로 대체하지 않습니다. 연결 실패가 그대로 보여야 합니다.
4. `components/features/*`: 훅으로 화면을 그립니다. 컴포넌트에서 `fetch`를 직접 호출하지 않습니다.

백엔드 응답은 Spring Boot `ApiResponse`(`{ success, data, error: { code, message } }`)와 같아야 하며 프론트 타입(`types/api.ts`)도 따릅니다.

### 컴포넌트 계층

`L0 기반(providers) → L1 ui → L2 common → L3 layout → L4 features → L5 page`

위 계층만 아래 계층을 import합니다. `ui`는 `common`·`features`를 모르고, `common`은 `Item` 같은 도메인 타입을 모릅니다. `components/ui`는 shadcn 생성물이지만 직접 수정해도 됩니다. 인벤토리와 설치 우선순위는 `docs/components.md`를 봅니다.

### 전역 Provider와 상태

- `components/providers/providers.tsx`가 Theme(next-themes), `QueryClientProvider`, `TooltipProvider`, `Toaster`를 묶습니다. QueryClient는 브라우저에서 한 번만, 서버에서는 요청마다 새로 만듭니다(`environmentManager.isServer()`). 기본값은 `staleTime` 60초, `retry: 1`입니다.
- 전역 상태는 Zustand를 쓰기로 했으나 현재 스토어는 없습니다(예시 `counter-store`는 삭제). 만들 때 SSR hydration 불일치를 피하려고 `persist`는 쓰지 않습니다.
- 폼은 React Hook Form + Zod. 스키마는 `lib/validations/`에 두고 Select·Checkbox·Switch는 `Controller`로 연결합니다 (`item-form.ts` 등 PRD 7절 규칙이 이미 있고, 레거시 `settings-form.tsx`는 `item-form` UI 구현 전까지 패턴 참고용으로 보존).
- 유틸 훅은 `usehooks-ts`로 통일합니다. SSR 화면에서는 `initializeWithValue: false`를 씁니다. 테이블 검색은 `useDebounceValue`, 정렬·페이지 나누기는 TanStack Table이 맡습니다.

## 자주 하는 작업

- **새 페이지**: `app/<경로>/page.tsx`에서 `PageContainer` + `PageHeader`로 조립만 하고, 화면 로직은 `components/features`에 둡니다. `metadata.title`을 지정합니다. 사이드바가 필요하면 `app/my/`(내 영역) 아래에 만듭니다.
- **메뉴 추가**: `config/site.ts`의 `navItems`(헤더), `mySidebarGroups`·`adminSidebarGroups`(사이드바·모바일 시트·브레드크럼)만 수정합니다. 사이트 이름도 여기서 바꿉니다. 로고는 `components/common/logo.tsx`의 `LogoMark`만 교체합니다.
- **새 API 연동**: `types/`에 응답 타입 → `lib/api/`에 서비스 함수 → `hooks/`에 훅(읽기 화면만 `useFallbackQuery` + `lib/mock` 샘플) → `features` 컴포넌트 순서로 만듭니다.
- **로딩 UI**: `app/loading.tsx`가 `PageContainer` + `Skeleton`으로 전역 로딩 화면을 맡습니다. 페이지별 로딩이 필요하면 해당 경로에 `loading.tsx`를 추가합니다.
- **커밋**: `/git:commit` 커맨드(`.claude/commands/git/commit.md`)로 이모지 + 컨벤셔널 형식, 한국어 메시지로 작성합니다.
- **환경 변수**: `NEXT_PUBLIC_API_BASE_URL`만 씁니다. 클라이언트 번들에 포함되므로 비밀값을 넣지 않고, `process.env`를 직접 읽지 말고 `lib/env.ts`의 `env`를 사용합니다.

## 코드 리뷰

- 코드 구현(기능 추가, 버그 수정, 리팩터링)을 마치면 작업을 끝내기 전에 반드시 `code-reviewer` 서브에이전트(`.claude/agents/code-reviewer.md`)를 실행합니다.
- 리뷰의 "필수 수정" 항목은 반영한 뒤 마무리합니다. 서브에이전트는 읽기 전용이므로 수정은 메인 세션이 합니다.
