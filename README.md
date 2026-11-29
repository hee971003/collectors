# 콜렉터즈

인형·피규어·잡화 등 모으는 물건을 한곳에 기록하고 쓴 돈을 자동으로 집계하며, 같은 취향의 사람들과 소식·작품·대화를 나누는 수집가 서비스입니다. 서비스명은 상표 확인 전(PRD 오픈 이슈 3번)이며 특정 IP 명칭을 쓰지 않습니다.

> 본 서비스는 개인이 만든 비공식 프로젝트이며, 어떤 원작·브랜드·권리자와도 관련이 없습니다. 상표와 저작물은 각 권리자에게 귀속됩니다.

## 프로젝트 개요

- **목적**: 수집품을 `카테고리 → 컬렉션 → 수집품` 구조로 기록하고, 가계부로 지출을 확인하며, 공지·자랑방·커뮤니티·채팅으로 소통합니다.
- **사용자**: 취미로 수집품을 모으는 개인 수집가와 그들의 커뮤니티. 비회원은 둘러보기만 하고, 기록·참여는 소셜 로그인(카카오·구글) 후 가능합니다.
- **정책**: 수집 기록과 가계부는 본인만 봅니다. 공개되는 것은 커뮤니티 글, 자랑방, 공지, 채팅뿐입니다.

## 화면 구성

| 주소 | 내용 | 상태 |
|---|---|---|
| `/` | 다크 홈(히어로, 카테고리, 기능 요약, 공지·자랑 미리보기, 비공식 고지) | 정적 뼈대 (샘플 데이터) |
| `/login` | 소셜 로그인 | 뼈대 (M1) |
| `/my/collection`, `/my/collection/manage` | 내 수집 기록, 컬렉션 관리 | 뼈대 (M2) |
| `/my/ledger` | 가계부 | 뼈대 (M3) |
| `/my/profile` | 내 프로필 | 뼈대 (M1) |
| `/notices` | 공지·제보 | 뼈대 (M4) |
| `/gallery`, `/community` | 자랑방, 커뮤니티 | 뼈대 (M5) |
| `/chat` | 카테고리 채팅 | 뼈대 (M6) |
| `/legal/terms`, `/legal/privacy`, `/legal/copyright` | 약관·방침·저작권 안내 | 뼈대 (M1, M5) |

관리자(`/admin/*`), 온보딩, 상세·작성 화면은 해당 단계에서 추가합니다. 전체 라우트는 `docs/PRD.md` 4절을 참고하세요.

## 기술 스택

| 기술 | 용도 |
|---|---|
| Next.js 16 (App Router, Turbopack) | 라우팅, 렌더링 (`cacheComponents` 사용) |
| React 19 / TypeScript | UI, 타입 |
| Tailwind CSS v4 | 스타일 (`tailwind.config` 없음, `globals.css`의 `@theme`) |
| shadcn/ui | UI 컴포넌트 (`src/components/ui`) |
| TanStack Query v5 / Table v8 | 서버 데이터 조회·캐시, 테이블 |
| React Hook Form + Zod | 폼 검증 |
| Recharts (shadcn chart) | 차트 |
| next-themes | 다크 고정 테마 |

백엔드는 Spring Boot REST API(`http://localhost:8088`)이며, 연결되지 않으면 읽기 화면은 `lib/mock` 샘플 데이터로 표시됩니다.

## 시작하기

요구 사항: Node.js 20.9 이상

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 프로덕션 빌드 (타입 검사 포함)
npm run lint    # ESLint
```

백엔드 주소를 바꾸려면 `.env.local`에 설정합니다. 클라이언트 번들에 포함되므로 비밀값을 넣지 마세요.

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8088
```

## 폴더 구조

```
src/
├─ app/            # 라우트 (/, /my/**, /notices, /gallery, /community, /chat, /login, /legal/**)
├─ components/     # ui(shadcn) · common · layout · features · providers
├─ config/site.ts  # 사이트 이름, 비공식 고지, 헤더·사이드바(내 영역·관리자) 메뉴
├─ hooks/          # TanStack Query 기반 데이터 훅
├─ lib/            # api 클라이언트, mock 샘플, Zod 스키마(validations)
└─ types/          # ApiResponse, Category, Collection, Item, LedgerSummary, 사용자·공지·자랑 등
```

컴포넌트 계층 규칙은 `docs/components.md`를 참고하세요.

## 개발 상태

- ✅ M0 기반(범위 내): 서비스명·메뉴·다크 고정 테마와 토큰, 새 타입·Zod 스키마·mock, `/my/*` 재배치, 다크 홈 뼈대
- 🔶 M0 남은 항목: `apiRequest` 인증 처리(`credentials`·CSRF·401), `useFallbackQuery` 폴백 조건 한정, `proxy.ts`, `use-current-user`, 백엔드 프로젝트
- ⏳ M1 로그인·프로필 → M2 수집 기록 → M3 가계부 → M4 공지·관리자 → M5 커뮤니티·자랑방·모더레이션 → M6 채팅 → M7 운영 준비

## 문서

- [PRD](./docs/PRD.md) - 상세 요구사항과 로드맵
- [컴포넌트 가이드](./docs/components.md)
- [개발 가이드](./CLAUDE.md)
