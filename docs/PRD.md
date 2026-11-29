# 콜렉터즈 운영 서비스 PRD

> 작성일: 2026-11-29 | 상태: 전면 개정 초안(v2) | 코드 구현 없음 (명세만)
> 표기: **[가정]** = 확정되지 않은 가정, **[확인필요]** = 구현 전 검증할 항목
> 우선순위: **P0** = MVP 필수, **P1** = 운영 출시 범위 포함(일정 부족 시 이월), **P2** = 출시 이후 후보
> 서비스명은 '콜렉터즈'이며 특정 IP 명칭을 쓰지 않습니다. 상표 충돌 여부는 오픈 이슈 3번에서 확인합니다.

## 1. 프로젝트 개요와 목표

**목적**: 인형·피규어·잡화 등 모으는 물건을 한곳에 기록하고 쓴 돈을 자동으로 집계하며, 같은 취향의 사람들과 소식·작품·대화를 나눈다.
**사용자**: 취미로 수집품을 모으는 개인 수집가와 그들의 커뮤니티. 비회원은 둘러보기만 하고, 기록·참여는 소셜 로그인 후 가능하다.

**핵심 구조**: `카테고리(대분류, 관리자 관리) → 컬렉션(IP·브랜드 등 사용자 정의) → 수집품`. 커뮤니티 게시판, 공지, 채팅방은 카테고리 단위로 나뉜다.

**목표**
- 수집품 1건 등록을 모바일에서 30초 안에 끝낸다. (필수 입력은 이름·카테고리·상태뿐)
- 가계부에서 총 수집 수, 총 지출, 월별 지출, 카테고리·컬렉션별 비율, 위시·예약 금액을 한 화면에서 확인한다. 가품 지출은 별도로 보인다.
- 신고·숨김·이용 정지 같은 운영 수단을 커뮤니티·자랑방·채팅 공개 전에 갖춘다.
- 특정 IP에 종속된 코드·문구·공식 이미지를 서비스가 제공하지 않는다.

**운영 정책 요약**
- 역할은 비회원, 회원, 관리자 세 가지다. 이메일 자체 가입, 1:1 DM, 사용자 정의 카테고리는 MVP 이후다.
- 수집 기록과 가계부 데이터는 본인만 본다(비공개 고정). 공개되는 것은 커뮤니티 글, 자랑방, 공지, 채팅뿐이다.
- 수익 모델(광고·유료화 등)은 결정하지 않았다(오픈 이슈 4번).

**범위 제외(MVP 이후)**: 이메일 자체 가입, 1:1 DM, 사용자 정의 카테고리, 수집 기록 공개·공유, 위시리스트 공유, 푸시·이메일 알림, 팔로우, 댓글 좋아요, 커뮤니티 글 이미지 첨부, 프로필 이미지 업로드, 다중 통화, CSV 가져오기·내보내기, 태그(캐릭터) 관리(F007).

## 2. 역할, 핵심 시나리오, 사용자 여정

### 역할과 권한

| 역할 | 할 수 있는 것 | 할 수 없는 것 |
|---|---|---|
| 비회원 | 홈, 공지, 자랑방, 커뮤니티 읽기, 로그인, 약관 열람 | 수집 기록, 글·댓글·좋아요, 제보, 신고, 채팅 |
| 회원 | 비회원 전부 + 수집 기록·가계부, 글·댓글·좋아요, 자랑방 게시, 공지 제보, 신고, 차단, 채팅, 프로필·탈퇴 | 관리 화면 |
| 정지된 회원 | 읽기, 본인 수집 기록·가계부 열람, 탈퇴 | 글·댓글·좋아요·자랑·제보·채팅·신고 쓰기 |
| 관리자 | 회원 전부 + 공지 작성·제보 승인, 신고 처리, 콘텐츠 숨김·삭제, 이용 정지·해제, 카테고리 관리 | - |

관리자 지정은 DB 시드 또는 서버 환경 설정으로만 한다. 관리자 지정 화면은 MVP 이후다. **[가정]**

### 핵심 시나리오

| # | 시나리오 | 결과 |
|---|---|---|
| S1 | 홈을 둘러보고 [시작하기]로 카카오 로그인, 닉네임을 정한다 | 내 수집 기록 화면 진입 |
| S2 | 매장에서 산 인형을 모바일로 등록한다 (사진, 이름, 카테고리, 금액, 구매처, 정품 여부) | 목록 상단 노출, 가계부 지출 반영 |
| S3 | 이번 달 지출과 가품 지출을 가계부에서 확인한다 | 월별 추이, 카테고리 비율, 정품·가품 분리 금액 |
| S4 | 공지에서 팝업 행사 일정을 보고, 알게 된 행사를 제보한다 | 관리자 승인 후 공지 게시 |
| S5 | 직접 뜨개질한 작품을 자랑방에 올리고 좋아요·댓글을 받는다 | 자랑방 노출 |
| S6 | 커뮤니티 글에 댓글을 달고, 부적절한 글을 신고한다 | 관리자가 숨김 처리 |
| S7 | 카테고리 채팅방에서 실시간으로 대화하고, 불쾌한 사용자를 차단한다 | 차단한 사용자의 메시지가 보이지 않음 |
| S8 | 관리자가 신고 목록을 처리하고 반복 위반자를 정지한다 | 콘텐츠 숨김, 사용자 정지 |

### 사용자 여정

```
홈 --[시작하기]--> 로그인 --소셜 로그인(카카오/구글)--> 서버 콜백
  ├─ 신규 회원 / 온보딩 미완료 → 온보딩(닉네임, 약관 동의) → 내 수집 기록
  └─ 기존 회원 → 돌아가려던 화면(next) 또는 내 수집 기록

비회원 둘러보기:  홈 / 공지 / 자랑방 / 커뮤니티(읽기)
  └─ 쓰기·좋아요·채팅·내 기록 접근 시 → 로그인(next 유지) → 원래 화면 복귀

내 수집 기록
  ├─ 카테고리 탭 → 컬렉션 필터 → 목록
  ├─ [수집품 추가] → 등록(이미지 업로드, 정품/가품) → 목록
  ├─ 행 클릭 → 상세/수정 → 저장·삭제 → 목록
  └─ [컬렉션 관리] → 컬렉션 CRUD
가계부 --카드·차트 클릭--> 필터가 걸린 수집 기록 목록

공지 --[제보하기]--> 제보 작성 --제출--> (관리자 승인 대기) --승인--> 공지 게시
자랑방/커뮤니티 --[글쓰기]--> 작성 --저장--> 상세 --[신고]--> 신고 접수 → 관리자 처리
채팅 방 목록 --입장--> 채팅방(연결 → 최근 이력 → 실시간) --끊김--> 자동 재연결

관리자: 신고 처리 / 공지·제보 / 회원 / 카테고리
```
- 로그인이 필요한 화면에 비회원이 접근하면 `/login?next=<원래 경로>`로 보낸다.
- 온보딩이 끝나지 않은 회원은 온보딩 외 모든 화면 접근 시 온보딩으로 보낸다.
- 정지된 회원이 쓰기를 시도하면 `403 ACCOUNT_SUSPENDED`와 해제 예정일 안내를 보여 준다.
- 컬렉션이 없어도 수집품은 등록할 수 있다("컬렉션 없음"). 컬렉션은 선택 사항이다. **[가정]**

## 3. 기능 요구사항

### 3.1 수집 기록·가계부

| ID | 기능 | 설명 | 우선순위 | 구현 화면 |
|---|---|---|---|---|
| **F001** | 수집품 CRUD | 이름, 금액, 구매처, 구매일, 수량, 상태(보유·위시·예약), 메모. 카테고리 필수, 컬렉션 선택 | P0 | 내 수집 기록, 수집품 등록, 수집품 상세 |
| **F002** | 수집품 이미지 | 수집품당 이미지 다중 업로드(서명 URL 방식), 순서·대표 이미지, 삭제 | P0 | 수집품 등록, 수집품 상세, 내 수집 기록 |
| **F003** | 정품·가품 표기 | 정품/가품/미확인 enum + 근거 메모. 가계부에서 별도 표시 | P0 | 수집품 등록, 수집품 상세, 내 수집 기록, 가계부 |
| **F004** | 카테고리·컬렉션 구조 | 카테고리(관리자 관리 목록) 조회, 사용자 컬렉션 CRUD(카테고리 하위) | P0 | 내 수집 기록, 컬렉션 관리 |
| **F005** | 목록 필터·검색·정렬 | 카테고리, 컬렉션, 상태, 정품 여부 필터. 이름·구매처·메모 검색. 이름·금액·구매일·등록일 정렬. URL 쿼리 동기화 | P0 | 내 수집 기록 |
| **F006** | 상태 빠른 전환 | 위시·예약 → 보유 전환 시 금액·구매일·정품 여부를 함께 입력받는 다이얼로그 | P1 | 내 수집 기록, 수집품 상세 |
| **F007** | 태그(캐릭터) 관리 | 컬렉션별 태그. 기존 구현 자산을 쓰되 MVP 화면에는 노출하지 않음 | P2 | (MVP 제외) |
| **F010** | 가계부 요약 | 총 수집 수, 총 지출, 정품·가품·미확인 지출 분리, 위시 예상 금액, 예약 금액 | P0 | 가계부 |
| **F011** | 월별 지출 추이 | 최근 12개월 막대 차트 + 표 대체, 가품 지출 구분 | P0 | 가계부 |
| **F012** | 비율 차트 | 카테고리별, 컬렉션별 지출·수량 비율 | P0 | 가계부 |

### 3.2 회원·인증

| ID | 기능 | 설명 | 우선순위 | 구현 화면 |
|---|---|---|---|---|
| **F020** | 소셜 로그인·로그아웃 | 카카오·구글 OAuth2 로그인, 세션 유지, 로그아웃, 비회원 접근 제한(`next` 복귀) | P0 | 로그인, 공통 헤더 |
| **F021** | 닉네임·프로필 | 최초 로그인 시 닉네임 설정과 약관 동의(온보딩), 닉네임·소개 수정 | P0 | 온보딩, 내 프로필 |
| **F022** | 회원 탈퇴 | 확인 절차 후 개인 데이터 삭제 또는 익명화(섹션 9) | P0 | 내 프로필 |

### 3.3 커뮤니티·공지·자랑방

| ID | 기능 | 설명 | 우선순위 | 구현 화면 |
|---|---|---|---|---|
| **F030** | 커뮤니티 게시판 | 카테고리별 게시판. 글 목록·검색, 글 작성, 작성자 수정·삭제 | P1 | 커뮤니티 홈, 게시판, 글 상세, 글 작성, 글 수정 |
| **F031** | 댓글 | 커뮤니티 글·자랑 작품에 댓글 작성, 작성자 삭제 (대댓글 없음) | P1 | 글 상세, 자랑 상세 |
| **F032** | 좋아요 | 커뮤니티 글·자랑 작품 좋아요 토글, 개수 표시 (댓글 좋아요는 제외) | P1 | 게시판, 글 상세, 자랑방, 자랑 상세, 홈 |
| **F040** | 공지 열람 | 운영진 공지(Notion DB)와 승인된 제보(백엔드)를 한 목록에서 조회. 카테고리·컬렉션 태그·월 필터, 이벤트 일자·링크 표시 | P1 | 공지 목록, 공지 상세, 홈 |
| **F041** | 공지 제보 | 회원이 공지를 제보(제목, 본문, 카테고리, 컬렉션 태그, 이벤트 일자, 링크). 관리자 승인 전에는 비공개. 내 제보 상태 확인 | P1 | 공지 제보 작성, 공지 목록 |
| **F042** | 공지 관리·제보 승인 | 운영진 공지 작성·수정·삭제는 Notion DB에서 수행(앱 내 CRUD 없음), 제보 승인·반려(사유)는 앱에서 처리 | P1 | 관리자 공지 |
| **F050** | 자랑방 | 팬아트·뜨개질 등 직접 만든 작품 이미지(1~5장) 게시, 작성자 수정·삭제, 최신·인기 정렬. 좋아요·댓글은 F032, F031 | P1 | 자랑방, 자랑 상세, 자랑 작성, 홈 |

### 3.4 채팅

| ID | 기능 | 설명 | 우선순위 | 구현 화면 |
|---|---|---|---|---|
| **F060** | 카테고리 채팅방 | 카테고리별 공개 채팅방 1개. 실시간 송수신, 입장 시 최근 이력(50건) 조회, 이전 이력 더 보기, 메시지 DB 저장 | P1 | 채팅 방 목록, 채팅방 |
| **F061** | 연결 인증·재연결 | 세션 기반 연결 인증, 끊김 시 자동 재연결(지수 백오프), 누락 메시지 보충, 연결 상태 표시 | P1 | 채팅방 |
| **F062** | 도배 방지·차단 | 전송 빈도·중복 제한, 사용자 차단·해제(차단 사용자 메시지 숨김). 메시지 신고는 F070 | P1 | 채팅방, 내 프로필 |

채팅은 규모가 커서 M6 단독 마일스톤이다. 일정이 부족하면 F060~F062 전체를 P2로 이월할 수 있으며, 이 경우 출시 범위에서 채팅 메뉴를 숨긴다.

### 3.5 관리·모더레이션

| ID | 기능 | 설명 | 우선순위 | 구현 화면 |
|---|---|---|---|---|
| **F070** | 신고 접수 | 글·댓글·자랑·채팅 메시지·사용자 신고(사유 enum + 상세). 같은 대상 중복 신고 방지 | P1 | 글 상세, 자랑 상세, 채팅방 |
| **F071** | 신고 처리·콘텐츠 조치 | 신고 큐 조회, 대상 콘텐츠 숨김·복원·삭제, 신고 처리·반려 기록 | P1 | 관리자 신고 |
| **F072** | 이용 정지·해제 | 기간·사유를 지정한 쓰기 정지, 해제, 회원 검색 | P1 | 관리자 회원 |
| **F073** | 카테고리 관리 | 카테고리 추가·이름·순서 수정·비활성화. 초기 목록은 DB 시드로 제공 | P1 | 관리자 카테고리 |

**운영 출시 게이트**: F070~F072가 없으면 F030(커뮤니티), F050(자랑방), F060(채팅)을 공개하지 않는다. 같은 마일스톤(M5, 채팅은 M6)에서 함께 구현한다.

### 3.6 공통·운영

| ID | 기능 | 설명 | 우선순위 | 구현 화면 |
|---|---|---|---|---|
| **F080** | 비공식 고지 | "비공식, 원작과 무관" 문구를 홈과 공통 푸터에 상시 표시 | P0 | 홈, 공통 푸터 |
| **F081** | 약관·방침·권리자 요청 안내 | 이용약관, 개인정보처리방침, 저작권 침해 신고 안내, 가입·업로드 시 동의 문구 | P0 | 이용약관, 개인정보처리방침, 저작권 안내, 온보딩, 자랑 작성 |
| **F082** | 샘플 데이터 폴백 | 백엔드 연결 실패 시 `lib/mock` 샘플 표시 + 안내 배너. **읽기 화면에 한정**, 쓰기·인증·채팅은 폴백 없음 | P0 | 홈, 가계부, 내 수집 기록, 컬렉션 관리, 공지 목록, 자랑방, 게시판 |
| **F083** | 홈 랜딩 | 다크 고정 홈. 히어로, 카테고리, 기능 요약, 최신 공지·인기 자랑 미리보기 | P0 | 홈 |

## 4. 화면/라우트 구성

### 4.1 메인(홈) UI

**디자인 원칙**: 검정 배경의 다크 고정 테마, 고대비 텍스트, 포인트 색 1개. 한 화면에는 핵심만 둔다. 모바일(360px)을 기준으로 한 열로 쌓고 `md` 이상에서 카드 열을 늘린다.

**테마 결정(선택안)**: **다크 고정**으로 한다. `ThemeProvider`에 `forcedTheme="dark"`를 주고 `ThemeToggle`을 제거한다. 근거는 (1) 대비 검증 대상이 한 벌이라 접근성 점검 비용이 절반이고 (2) 브랜드 인상이 일관된다는 점이다. 대안인 "다크 기본 + 토글"은 라이트 팔레트를 별도로 설계·검증해야 하므로 MVP 이후로 미룬다.

| 토큰 | 값 | 용도 | 대비비 (배경 기준) |
|---|---|---|---|
| background | `#000000`(홈 히어로) / `#0a0a0a`(앱 화면) | 페이지 배경 | - |
| card | `#141414` | 카드, 패널 | - |
| foreground | `#fafafa` | 본문·제목 | 20.1 / 19.0 |
| muted-foreground | `#a3a3a3` | 보조 문구 | 7.8 (`#0a0a0a`), 7.3 (card) |
| accent(포인트 1색) | `#fbbf24` | 버튼, 링크, 활성 메뉴, 좋아요 | 11.9 |
| accent-foreground | `#000000` | 포인트 버튼 위 글자 | 12.6 |
| border | `#2e2e2e` | 장식용 구분선 (정보 전달에 쓰지 않음) | 1.5 (장식이라 기준 제외) |
| input-border | `#737373` | 입력창·컨트롤 테두리 | 4.2 (UI 3:1 이상) |
| destructive | `#f87171` | 오류·삭제 (의미 색, 포인트 색과 별개) | 7.2 |

대비비는 계산값이며 구현 후 실측으로 재확인한다. **[가정]** 포인트 색은 앰버로 가정하며 변경 가능하다. 포인트 색은 1개만 쓰고, 오류 색만 예외로 둔다. 카테고리·컬렉션 구분용 12색 팔레트(`ColorKey`)는 다크 배경 기준으로 다시 검증한다(오픈 이슈 14번).

**섹션 순서**: 헤더 → 히어로 → 카테고리 카드 → 핵심 기능 요약 → 최신 공지·인기 자랑 → 푸터(비공식 고지).

**와이어프레임 (모바일 기준, 검정 배경)**
```
[헤더]  ◆ 콜렉터즈                         [로그인]  [☰]
        (md 이상: 로고  공지 자랑방 커뮤니티 채팅  ......  [로그인])
------------------------------------------------------------
[히어로]
        모으는 즐거움,
        쓰는 돈까지 한눈에.
        기록하고, 정리하고, 같이 이야기해요.

        [ 시작하기 → ]        (포인트 색 버튼, 비로그인=로그인으로 이동,
                               로그인=내 수집 기록으로 이동)
------------------------------------------------------------
[카테고리]  무엇을 모으세요?
        +-----------+  +-----------+
        | (인형)    |  | (피규어)  |        카드 3~4개
        | 인형      |  | 피규어    |        탭하면 해당 카테고리
        +-----------+  +-----------+        커뮤니티 게시판으로 이동
        +-----------+  +-----------+
        | (잡화)    |  | 더 보기   |
        | 잡화      |  | 카드·문구…|
        +-----------+  +-----------+
------------------------------------------------------------
[핵심 기능]  한 줄 카드 3개 (아이콘 + 제목 + 한 줄 설명)
        (기록)    수집 기록   사진과 정품·가품 여부까지 기록
        (가계부)  가계부      쓴 돈이 자동으로 모여요
        (대화)    커뮤니티    공지, 자랑, 채팅을 한곳에서
------------------------------------------------------------
[최신 공지]                                    [전체 보기 >]
        - 공지 제목 1                       12.05 행사
        - 공지 제목 2                       12.10 발매
        - 공지 제목 3                       12.15 팝업
[인기 자랑]                                    [전체 보기 >]
        +--------+ +--------+ +--------+       썸네일 3장
        | 이미지 | | 이미지 | | 이미지 |       제목, 좋아요 수
        +--------+ +--------+ +--------+
------------------------------------------------------------
[푸터]  이용약관 · 개인정보처리방침 · 저작권 안내
        본 서비스는 개인이 만든 비공식 프로젝트이며, 어떤 원작·
        브랜드·권리자와도 관련이 없습니다. 상표와 저작물은 각
        권리자에게 귀속됩니다.
```
- 이미지·로고는 공식 자료를 쓰지 않는다. 일러스트·이모지·`lucide-react` 아이콘만 쓴다. 카테고리 카드의 아이콘은 관리자가 지정한 `emoji`를 쓴다.
- 최신 공지(3건)와 인기 자랑(3건, 최근 7일 좋아요순 **[가정]**)은 백엔드 연결 실패 시 샘플로 대체하고 안내 배너를 보인다(F082).
- 공지·자랑이 0건이면 해당 섹션을 숨기지 않고 "아직 등록된 공지가 없어요" 빈 상태를 보인다.
- 포커스 링은 포인트 색으로 항상 보이게 하고, 터치 대상은 44×44px 이상으로 한다.

### 4.2 라우트 구성

**`/dashboard/*`는 `/my/*`로 재배치한다(권장 채택).** 대시보드는 "내 것" 영역과 공개 영역을 구분하는 이름이 아니고, 가계부·수집 기록·프로필이 모두 로그인 회원의 개인 영역이기 때문이다. 배포 이력이 없으므로 `/dashboard`에서의 리디렉션은 두지 않는다. **[가정]**

앱 셸(`SidebarProvider` + `AppSidebar`)은 `/my/*`와 `/admin/*`에서 쓰고, 나머지 공개·참여 화면은 `PublicShell`을 쓴다.

| 화면 | 라우트 | 기능 ID | 접근 | 진입 |
|---|---|---|---|---|
| 홈 | `/` | F080, F082, F083, F032 | 공개 | 직접 접속 |
| 로그인 | `/login` | F020, F081 | 공개 (로그인 상태면 `/my/collection`으로) | 홈 [시작하기], 보호 화면 접근 |
| 온보딩 | `/onboarding` | F021, F081 | 로그인(온보딩 미완료) | 최초 로그인 후 자동 이동 |
| 공지 목록 | `/notices` | F040, F041, F082 | 공개 | 헤더, 홈 |
| 공지 상세 | `/notices/[noticeId]` | F040 | 공개 | 공지 목록 행 |
| 공지 제보 작성 | `/notices/new` | F041, F081 | 로그인 | 공지 목록 [제보하기] |
| 자랑방 | `/gallery` | F050, F032, F082 | 공개 | 헤더, 홈 |
| 자랑 상세 | `/gallery/[showcaseId]` | F050, F031, F032, F070 | 공개(쓰기는 로그인) | 자랑방 카드 |
| 자랑 작성 | `/gallery/new` | F050, F002, F081 | 로그인 | 자랑방 [작품 올리기] |
| 커뮤니티 홈 | `/community` | F030, F082 | 공개 | 헤더 |
| 게시판 | `/community/[categorySlug]` | F030, F032, F082 | 공개 | 커뮤니티 홈, 홈 카테고리 카드 |
| 글 상세 | `/community/[categorySlug]/[postId]` | F030, F031, F032, F070 | 공개(쓰기는 로그인) | 게시판 행 |
| 글 작성 | `/community/[categorySlug]/new` | F030 | 로그인 | 게시판 [글쓰기] |
| 글 수정 | `/community/[categorySlug]/[postId]/edit` | F030 | 로그인(작성자) | 글 상세 [수정] |
| 채팅 방 목록 | `/chat` | F060 | 로그인 | 헤더 |
| 채팅방 | `/chat/[roomId]` | F060, F061, F062, F070 | 로그인 | 채팅 방 목록 |
| 내 수집 기록 | `/my/collection` | F001, F002, F003, F004, F005, F006, F082 | 로그인 | 사이드바, 로그인 후 기본 화면 |
| 수집품 등록 | `/my/collection/new` | F001, F002, F003 | 로그인 | 내 수집 기록 [수집품 추가] |
| 수집품 상세/수정 | `/my/collection/[itemId]` | F001, F002, F003, F006 | 로그인(소유자) | 내 수집 기록 행 |
| 컬렉션 관리 | `/my/collection/manage` | F004, F082 | 로그인 | 내 수집 기록 [컬렉션 관리], 사이드바 |
| 가계부 | `/my/ledger` | F010, F011, F012, F003, F082 | 로그인 | 사이드바 |
| 내 프로필 | `/my/profile` | F021, F022, F062 | 로그인 | 헤더 사용자 메뉴, 사이드바 |
| 관리자 공지 | `/admin/notices` | F042 | 관리자 | 관리자 사이드바 |
| 관리자 신고 | `/admin/reports` | F071 | 관리자 | 관리자 사이드바 (`/admin` 기본) |
| 관리자 회원 | `/admin/users` | F072 | 관리자 | 관리자 사이드바 |
| 관리자 카테고리 | `/admin/categories` | F073 | 관리자 | 관리자 사이드바 |
| 이용약관 | `/legal/terms` | F081 | 공개 | 푸터, 온보딩 |
| 개인정보처리방침 | `/legal/privacy` | F081 | 공개 | 푸터, 온보딩 |
| 저작권 안내 | `/legal/copyright` | F081 | 공개 | 푸터, 자랑 작성 |

- 사용자 요청 목록의 `/community/*/new`는 `/community/[categorySlug]/new`로, 글 수정 화면은 작성자 수정(F030) 때문에 추가했다. `/chat` 방 목록, `/onboarding`, `/notices/new`, `/admin/categories`, `/legal/*`도 기능 구현에 필요해 추가한 화면이다. 불필요하면 `/chat`은 `/chat/[첫 번째 방]`으로 대체할 수 있다. **[확인필요]**
- 수집품 목록 쿼리 키: `?categoryId=&collectionId=&status=&authenticity=&q=`. 컬렉션 생성·수정은 별도 페이지 없이 `Dialog`로 처리한다.
- 로그인이 필요한 라우트의 1차 차단은 `src/proxy.ts`(Next.js 16의 Middleware 후속)에서 세션 쿠키 유무만 확인해 `/login?next=`로 보내는 낙관적 검사로 한다. 실제 권한 판정은 항상 백엔드가 한다. 관리자 화면은 `GET /users/me`의 `role`로 한 번 더 확인한다.
- 정적 공개 화면(홈, 공지, 자랑방, 커뮤니티 읽기)과 사용자별 상태(좋아요 여부, 로그인 표시)를 섞는 방식은 `cacheComponents` 설정과 충돌할 수 있다. **[확인필요]** 구현 전 `node_modules/next/dist/docs/`의 캐싱·인증 가이드를 읽는다.

### 4.3 메뉴 구조와 기능 매핑

```
헤더 (공통)
├── 홈                      F083, F080
├── 공지                    F040, F041
├── 자랑방                  F050, F032
├── 커뮤니티                F030, F032
├── 채팅 (비회원은 로그인 유도)   F060
└── 우측: 비로그인 [로그인] F020
         로그인 사용자 메뉴(아바타 드롭다운)
         ├── 내 수집 기록   F001
         ├── 가계부         F010
         ├── 내 프로필      F021
         ├── 관리자 (관리자만) F071
         └── 로그아웃       F020

사이드바 "내 영역" (/my/*)
├── 수집 기록    F001, F002, F003, F005, F006
├── 컬렉션 관리  F004
├── 가계부       F010, F011, F012
└── 프로필       F021, F022

사이드바 "관리자" (/admin/*)
├── 신고         F071
├── 공지·제보    F042
├── 회원         F072
└── 카테고리     F073

푸터: 이용약관, 개인정보처리방침, 저작권 안내 (F081), 비공식 고지 (F080)
```

모바일(lg 미만)은 기존 `MobileNav` 시트에 헤더 메뉴와 사이드바 메뉴를 함께 보인다.

### 4.4 화면별 상세

**홈 (`/`)** — 역할: 서비스 소개와 진입. 행동: [시작하기], 카테고리 카드·공지·자랑 미리보기 클릭. 기능: 4.1 구성, 비공식 고지(F080), 미리보기 샘플 폴백(F082). `PublicShell`을 쓰되 다크 고정.

**로그인 (`/login`)** — 역할: 소셜 로그인 진입. 기능: [카카오로 계속하기], [구글로 계속하기] 링크(백엔드 `GET /oauth2/authorization/{provider}`로 이동), `next` 전달, 약관·방침 링크, 로그인 실패 시 오류 안내. 이메일 입력 폼은 없다. 이미 로그인한 경우 내 수집 기록으로 보낸다.

**온보딩 (`/onboarding`)** — 역할: 최초 로그인 보완. 기능: 닉네임 입력과 중복 확인, 이용약관·개인정보 동의 체크박스(필수), 제출 시 `PUT /users/me/onboarding`. 완료 후 `next` 또는 내 수집 기록으로 이동한다.

**내 수집 기록 (`/my/collection`)** — 역할: 수집 기록의 중심. 행동: 카테고리 탭 선택, 컬렉션 칩 선택, 필터·검색·정렬, 상태 전환, 행 클릭.
- 기능: 카테고리 탭(전체 + 활성 카테고리), 컬렉션 칩, 필터 바(상태·정품 여부), 검색창(300ms 디바운스), TanStack Table(md 이상)/카드 목록(md 미만), 대표 이미지 썸네일, 상태·정품 여부 배지(가품은 텍스트로 "가품" 표시), "필터 결과 N건, 합계 금액", [수집품 추가], [컬렉션 관리].
- 다음 이동: 행 → 수집품 상세, [수집품 추가] → 수집품 등록. 비어 있으면 "첫 수집품을 등록해 보세요" 빈 상태.

**수집품 등록 (`/my/collection/new`)** — 폼: 이름·카테고리·상태(필수), 컬렉션(카테고리 선택 시 옵션 갱신), 이미지(최대 5장), 금액·수량·구매일·구매처, 정품 여부(`OWNED`일 때만 선택 가능)·근거 메모, 메모. 상태별 필수 항목 전환(섹션 7). 저장 후 토스트와 목록 복귀. `?categoryId=&collectionId=`로 미리 선택.

**수집품 상세/수정 (`/my/collection/[itemId]`)** — 등록과 같은 `ItemForm`으로 수정, 이미지 추가·삭제·순서 변경, 상태 전환(F006), 삭제 확인 `Dialog`. 타인의 항목이거나 없는 ID는 `not-found`(존재 여부를 숨긴다).

**컬렉션 관리 (`/my/collection/manage`)** — 카테고리별로 묶인 컬렉션 목록(이모지, 색상 점, 이름, 수집품 수, 보유 지출), [컬렉션 추가]·수정 `Dialog`(카테고리, 이름, 이모지, 색상, 설명), 삭제는 수집품이 0건일 때만 가능하며 아니면 "수집품 N건을 먼저 옮기거나 삭제해 주세요" 안내.

**가계부 (`/my/ledger`)** — 역할: 지출·수집 현황 요약. 기능: 요약 카드(`StatCard`: 총 수집 수, 총 지출, 위시 예상, 예약 금액), "정품 · 가품 · 미확인" 지출 분리 막대와 금액, 월별 지출 막대(가품 구간 구분, F011), 카테고리별·컬렉션별 도넛/가로 막대(F012), 카테고리·컬렉션 필터, 차트 "표로 보기" 토글, 수집품이 0건일 때 빈 상태. 카드·범례 클릭 시 필터가 걸린 내 수집 기록으로 이동.

**내 프로필 (`/my/profile`)** — 닉네임·소개 수정(F021), 연결된 로그인 수단 표시(읽기), 차단한 사용자 목록과 해제(F062), 회원 탈퇴(F022, 안내 문구와 닉네임 재입력 확인 `Dialog`).

**공지 목록 (`/notices`)** — 카테고리·컬렉션 태그·월 필터, 공지 카드(제목, 카테고리, 이벤트 일자, 출처 배지 "운영진"/"제보"), 페이지 나누기, [제보하기](로그인 필요), 로그인한 회원에게는 내 제보 상태(대기·승인·반려) 목록 탭.
**공지 상세 (`/notices/[noticeId]`)** — 본문, 이벤트 일자, 외부 링크(새 탭, `rel="noopener noreferrer nofollow"`, 이동 전 안내), 비공식 고지.
**공지 제보 작성 (`/notices/new`)** — 제목, 본문, 카테고리, 컬렉션 태그, 이벤트 시작·종료일, 링크 입력. 제출 시 "관리자 확인 후 게시됩니다" 안내.

**자랑방 (`/gallery`)** — 카테고리 필터, 최신·인기 정렬, 이미지 카드 격자(좋아요 수), [작품 올리기].
**자랑 상세 (`/gallery/[showcaseId]`)** — 이미지 뷰어, 설명, 좋아요 토글, 댓글, 신고, 작성자의 수정·삭제.
**자랑 작성 (`/gallery/new`)** — 제목, 설명, 카테고리, 이미지 1~5장, "직접 만든 작품이며 저작권 책임이 본인에게 있음" 동의 체크박스(필수), 저작권 안내 링크.

**커뮤니티 홈 (`/community`)** — 카테고리별 게시판 목록과 최신 글 요약. **게시판 (`/community/[categorySlug]`)** — 글 목록(제목, 작성자, 댓글·좋아요 수, 작성일), 검색, 페이지 나누기, [글쓰기]. **글 상세** — 본문, 좋아요, 댓글 목록·작성, 신고, 작성자의 수정·삭제. **글 작성·수정** — 제목·본문 폼(텍스트만).

**채팅 방 목록 (`/chat`)** — 카테고리별 방 카드(이름, 최근 메시지 시각). **채팅방 (`/chat/[roomId]`)** — 메시지 목록(입장 시 최근 50건, 위로 스크롤하면 이전 이력), 입력창, 연결 상태 배지(연결됨/재연결 중/끊김), 메시지별 [신고]·[사용자 차단] 메뉴, 차단한 사용자 메시지 숨김, 전송 제한 시 안내, 정지 회원은 입력창 비활성.

**관리자 신고 (`/admin/reports`)** — 상태·대상 유형 필터, 신고 목록, 상세 패널(대상 콘텐츠 미리보기, 신고 사유, 신고자 수), 조치 버튼(숨김·삭제·복원, 사용자 정지, 반려). **관리자 공지 (`/admin/notices`)** — 제보 대기(승인·반려, 반려 사유 필수)와 "Notion에서 공지 관리" 안내 링크. 운영진 공지 작성·수정·삭제는 Notion에서 한다. **관리자 회원 (`/admin/users`)** — 닉네임 검색, 상태 필터, 정지(기간·사유)·해제, 신고 이력 요약. **관리자 카테고리 (`/admin/categories`)** — 추가, 이름·이모지·순서 수정, 비활성화(비활성 카테고리는 신규 등록 불가, 기존 데이터는 유지).

**약관·방침·저작권 안내 (`/legal/*`)** — 정적 문서. 저작권 안내에는 권리자 요청 접수 방법과 처리 절차(섹션 9)를 쓴다.

### 4.5 기존 코드 재사용 및 정리

기존 앱 셸·공통 컴포넌트는 그대로 쓰고, 도메인 이름만 바꾼다.

| 구분 | 대상 | 처리 |
|---|---|---|
| 재사용 | `SidebarProvider`+`AppSidebar`+`SidebarInset` 구조, `AppTopbar`, `SiteHeader/Footer`, `PublicShell`, `PageContainer`, `PageHeader`, `StatCard`, `DataPagination`, `FallbackNotice`, `Logo` | 그대로 사용 (사이드바는 그룹을 prop으로 받도록 확장) |
| 패턴 재사용 | `users-table.tsx`(TanStack Table + 디바운스 검색) → `items-table.tsx`·`admin-users-table.tsx`, `users-list.tsx`(카드형) → `items-card-list.tsx`, `weekly-visits-chart.tsx` → `monthly-spending-chart.tsx`, `dashboard-overview.tsx` → `ledger-overview.tsx`, `settings-form.tsx`(Controller 패턴) → `item-form.tsx`·`profile-form.tsx` | 교체 작성 |
| 훅 재사용 | `useFallbackQuery`(조건 수정 후 읽기 화면 전반), `useHealthCheck`(그대로) | 4.6 참고 |
| 제거 | `ThemeToggle`(다크 고정), 가짜 사용자 목록 관련 파일(`users-list`, `users-table`, `use-users`, `lib/api/users.ts`, `lib/mock/users.ts`, `lib/user-status.ts`), `weekly-visits-chart`, `settings-form`(+ 검증 스키마) | 대체 구현 완료 후 삭제 |
| 신규 shadcn | `popover`, `radio-group`, `scroll-area`, `alert-dialog`(삭제·탈퇴 확인, 선택), `collapsible` | `npx shadcn@latest add` |
| 신규 라이브러리 | STOMP 클라이언트(`@stomp/stompjs`), 이미지 미리보기·압축은 브라우저 기본 API만 사용 | M6에서 도입 |

### 4.6 기존 코드 영향

현재 코드는 이전 PRD의 M0가 끝난 상태다(타입·Zod·mock, `/dashboard`·`/dashboard/goods`·`/dashboard/collections` 뼈대, `siteConfig.name`이 구 가칭). 아래가 이번 개정으로 바뀌는 지점이다. 이 문서 작성에서는 코드를 바꾸지 않았다.

| 영역 | 현재 상태 | 필요한 변경 |
|---|---|---|
| `config/site.ts` | 구 가칭 이름·설명, `navItems`(홈·대시보드), `sidebarGroups` 1개 | 이름·설명 교체, `navItems`를 홈·공지·자랑방·커뮤니티·채팅으로, `sidebarGroups`를 `mySidebarGroups`/`adminSidebarGroups`로 분리. 고지 문구는 유지 |
| `app/layout.tsx`, `providers/theme-provider.tsx`, `globals.css` | `defaultTheme="system"`, 라이트·다크 토큰 | `<html className="dark">`, `forcedTheme="dark"`, 토큰을 4.1 값으로 교체(라이트 팔레트 제거) |
| `site-header.tsx`, `mobile-nav.tsx` | `ThemeToggle`, 로그인 UI 없음 | `ThemeToggle` 제거, 로그인 버튼/사용자 드롭다운, 비회원의 채팅 메뉴 처리 |
| `app/page.tsx` | 목록형 소개, 링크가 `/dashboard` | 4.1 구성으로 재작성, 링크를 `/login`(로그인 시 `/my/collection`)으로 |
| `app/dashboard/*` | `layout`, `page`, `goods`, `collections` | `app/my/`로 이동: `layout.tsx` → `my/layout.tsx`(공통 셸 추출 후 `admin/layout.tsx`도 사용), `dashboard/page` → `my/ledger`, `goods` → `my/collection`, `collections` → `my/collection/manage` |
| `app-sidebar.tsx`, `app-topbar.tsx` | `siteConfig.sidebarGroups`를 직접 읽음. 브레드크럼은 경로 조각을 메뉴명으로 매핑하고 동적 라우트는 조각 그대로 표시 | `groups` prop으로 변경. `[itemId]`·`[noticeId]` 같은 동적 조각의 라벨 처리 추가 **[확인필요]** |
| `site-footer.tsx`, `not-found.tsx`, `error.tsx` | 고지 문구, 구 서비스 문구 | 약관·방침·저작권 링크 추가, 문구 교체 |
| `lib/api/client.ts` | `credentials` 미지정, 인증 처리 없음 | `credentials: "include"`, 변경 요청에 CSRF 헤더, `UNAUTHENTICATED`(401) 시 로그인 이동. 삭제 응답은 `200 + data: null`을 유지하므로 본문 없는 응답 처리는 불필요 |
| `types/api.ts` | `ApiResponse`, `ApiErrorBody(code, message)` | `PageResponse<T>` 추가, 필드 오류용 `details?` 추가 **[확인필요]** |
| `hooks/use-fallback-query.ts` | 모든 오류에서 폴백 | 폴백을 `NETWORK_ERROR`·`TIMEOUT`·5xx로 한정. 401·403·404는 폴백하지 않고 그대로 던짐. 운영 환경 폴백 여부는 오픈 이슈 15번. 환경 값은 `lib/env.ts`를 통해서만 읽는다 |
| `types/goods.ts`, `lib/validations/goods-form.ts`, `lib/mock/goods.ts` | `Goods`, 시리즈·태그 포함, 컬렉션 필수 | `Item`으로 개명, `categoryId`·`authenticity`·`authenticityNote`·`images` 추가, 컬렉션 선택화, 시리즈·태그 제거, 위시·예약은 정품 여부 `UNKNOWN` 고정 |
| `types/collection.ts`, `collection-form.ts`, `lib/mock/collections.ts` | `Collection`, `Tag`(컬렉션 단독) | `Collection`에 `categoryId` 추가, `Category` 타입 신설, `Tag`는 F007로 보류(화면 미노출) |
| `types/dashboard.ts`, `lib/api/dashboard.ts`, `use-dashboard-summary.ts`, `lib/mock/dashboard.ts` | 대시보드 요약 | `ledger`로 개명, 정품·가품·미확인 지출·월별 가품 금액 추가, `byTag` 제거 |
| `types/user.ts`, `lib/mock/users.ts` | 샘플 목록용 User | 로그인 사용자 `User`(id, nickname, role, status 등)로 재정의 |
| `lib/validations/color-keys.ts` | 12색 팔레트 키 | 다크 배경 대비 재검증 후 조정 |
| 신규 | 없음 | `src/proxy.ts`(낙관적 라우트 보호), `hooks/use-current-user.ts`(`GET /users/me`, 폴백 없음), 이미지 업로드 훅·유틸, 채팅 클라이언트(`lib/chat`) |
| 문서 | `CLAUDE.md`에 `/dashboard` 앱 셸 설명, `docs/components.md` 인벤토리, README | 이번 작업 범위 밖. 구현 중 라우트가 바뀌는 시점에 별도로 갱신 **[확인필요]** |

## 5. 데이터 모델

ID는 `Long`(자동 증가), 금액은 원화 정수(`Long`), 날짜는 `LocalDate`(`YYYY-MM-DD`), 일시는 UTC ISO 8601. 모든 테이블은 `createdAt`, `updatedAt`(`Instant`)을 갖는다(아래 표에서는 생략).

**접근 제어 원칙**
- 사용자 ID는 항상 서버 세션에서만 얻는다. 요청 본문·URL의 `userId`는 신뢰하지 않는다.
- 사용자 소유 데이터(Collection, Item, ItemImage, Block, NoticeSubmission)는 모든 Repository 조회·변경에 `userId` 조건을 넣는다. 타인의 데이터는 `404`로 응답해 존재 여부를 숨긴다.
- 공개 콘텐츠(Post, Comment, Showcase, Notice)는 읽기를 공개하고, 쓰기는 로그인·정지 여부를 확인하며, 수정·삭제는 작성자 또는 관리자만 한다.
- `HIDDEN`·`DELETED` 상태 콘텐츠는 일반 사용자 응답에서 제외한다(관리자 API만 조회).

| 엔티티 | 읽기 | 쓰기 | 수정·삭제 |
|---|---|---|---|
| Collection, Item, ItemImage | 소유자 | 회원 | 소유자 |
| Post, Comment, Showcase | 공개(ACTIVE) | 회원(정지 제외) | 작성자, 관리자(상태 변경) |
| Notice | 공개(PUBLISHED) | 관리자 | 관리자 |
| NoticeSubmission | 제출자, 관리자 | 회원(정지 제외) | 관리자(심사) |
| ChatRoom, ChatMessage | 회원 | 회원(정지 제외) | 관리자(숨김) |
| Report | 관리자 | 회원 | 관리자(처리) |
| Block | 소유자 | 회원 | 소유자 |
| Category | 공개 | 관리자 | 관리자 |

### User (회원, 소셜 계정 연결)
| 필드 | 설명 | 타입/관계 |
|---|---|---|
| id | 고유 식별자 | Long |
| nickname | 닉네임 (대소문자 무시 중복 불가, 온보딩 전 null) | String(2~12)? |
| bio | 소개 | String?(≤100) |
| avatarUrl | 소셜 제공 프로필 이미지 URL | String? |
| email | 소셜 제공 이메일 (동의 시) | String? **[확인필요]** |
| role | 역할 | Enum `USER`·`ADMIN` |
| status | 상태 | Enum `ACTIVE`·`SUSPENDED`·`WITHDRAWN` |
| suspendedUntil, suspendReason | 정지 만료일(null이면 무기한), 사유 | LocalDateTime?, String? |
| agreedTermsVersion, agreedPrivacyVersion, agreedAt | 동의한 약관 버전과 시각 | String?, Instant? |
| onboardedAt | 온보딩 완료 시각 | Instant? |

### SocialAccount (소셜 계정 연결)
| 필드 | 설명 | 타입/관계 |
|---|---|---|
| id | 고유 식별자 | Long |
| userId | 회원 | → User.id |
| provider | 로그인 수단 | Enum `KAKAO`·`GOOGLE` |
| providerUserId | 제공자 측 사용자 ID | String |

유니크 `(provider, providerUserId)`. 이메일이 같아도 제공자가 다르면 별개 계정으로 둔다(자동 병합 없음). **[가정]**

### Category (카테고리, 관리자 관리)
| 필드 | 설명 | 타입/관계 |
|---|---|---|
| id | 고유 식별자 | Long |
| slug | URL용 식별자 (변경 불가, 유니크) | String(영문 소문자·하이픈) |
| name | 표시 이름 | String(1~20) |
| emoji | 대표 이모지 | String? |
| sortOrder | 표시 순서 | Int |
| active | 신규 등록 가능 여부 | Boolean |

초기 시드: 인형, 피규어, 잡화(필수), 카드·트레이딩 카드, 문구·스티커, 패션 잡화, 앨범·음반, 기타(추천). 카테고리 삭제 기능은 두지 않고 비활성화만 한다. 카테고리 추가 시 `ChatRoom`이 함께 생성된다.

### Collection (컬렉션, IP·브랜드 등 사용자 정의)
| 필드 | 설명 | 타입/관계 |
|---|---|---|
| id | 고유 식별자 | Long |
| userId | 소유자 | → User.id |
| categoryId | 소속 카테고리 | → Category.id |
| name | 이름 (사용자·카테고리 내 중복 불가) | String(1~30) |
| emoji, color, description | 이모지, 팔레트 키, 설명(≤200) | String?, String(enum 키), String? |

### Item (수집품)
| 필드 | 설명 | 타입/관계 |
|---|---|---|
| id | 고유 식별자 | Long |
| userId | 소유자 | → User.id |
| categoryId | 카테고리 (필수) | → Category.id |
| collectionId | 컬렉션 (선택, 같은 카테고리만 허용) | → Collection.id? |
| name | 이름 | String(1~100) |
| status | 상태 | Enum `OWNED`·`WISHLIST`·`PREORDER` |
| authenticity | 정품·가품 여부 (기본 `UNKNOWN`) | Enum `GENUINE`·`FAKE`·`UNKNOWN` |
| authenticityNote | 판단 근거 메모 | String?(≤300) |
| price | 개당 금액(원) | Long? (0~100,000,000) |
| quantity | 수량 | Int (기본 1, 1~999) |
| purchasedAt, store, memo | 구매일, 구매처(≤50), 메모(≤500) | LocalDate?, String?, String? |

### ItemImage (수집품 이미지)
| 필드 | 설명 | 타입/관계 |
|---|---|---|
| id | 고유 식별자 | Long |
| itemId, userId | 수집품, 소유자 | → Item.id, → User.id |
| objectKey | 스토리지 객체 키 (`users/{userId}/items/...`) | String |
| contentType, sizeBytes | 서버가 검증한 형식·크기 | String, Long |
| sortOrder | 순서 (0이 대표 이미지) | Int |

### Post (커뮤니티 글) / Comment (댓글) / Reaction (좋아요)
| 엔티티 | 필드 | 설명 |
|---|---|---|
| Post | id, authorId(→User), categoryId(→Category), title(1~100), body(1~5,000), status(`ACTIVE`·`HIDDEN`·`DELETED`), likeCount, commentCount | 카테고리 게시판 글 |
| Comment | id, authorId, targetType(`POST`·`SHOWCASE`), targetId, body(1~500), status | 글·자랑 공용 댓글 (대댓글 없음) |
| Reaction | id, userId, targetType(`POST`·`SHOWCASE`), targetId | 좋아요. 유니크 `(userId, targetType, targetId)` |

작성자가 삭제하면 `DELETED`(소프트 삭제)로 표시하고 신고 대응을 위해 30일 뒤 물리 삭제한다. **[가정]**

### Showcase (자랑방) / ShowcaseImage
| 엔티티 | 필드 | 설명 |
|---|---|---|
| Showcase | id, authorId, categoryId, title(1~100), description(≤1,000), status, likeCount, commentCount | 직접 만든 작품 게시물 |
| ShowcaseImage | id, showcaseId, objectKey, contentType, sizeBytes, sortOrder | 1~5장. 사용자 요청 엔티티 목록 외에 `ItemImage`와 같은 이유로 추가 |

### Notice (공지) / NoticeSubmission (제보)
| 엔티티 | 필드 | 설명 |
|---|---|---|
| Notice | id, authorId, categoryId?, collectionTag(≤30)?, title(1~100), body(1~3,000), eventStartDate?, eventEndDate?, linkUrl?, source(`ADMIN`·`SUBMISSION`, `ADMIN`은 Notion 출처로 대체 시 백엔드에 저장하지 않음), status(`DRAFT`·`PUBLISHED`·`ARCHIVED`), publishedAt | 공개 공지. `collectionTag`는 자유 입력 문자열 |
| NoticeSubmission | id, submitterId, categoryId?, collectionTag?, title, body, eventStartDate?, eventEndDate?, linkUrl?, status(`PENDING`·`APPROVED`·`REJECTED`), rejectReason?, reviewedBy?, reviewedAt?, noticeId? | 승인 시 `Notice`(source `SUBMISSION`)를 만들고 `noticeId`로 연결 |

### ChatRoom / ChatMessage
| 엔티티 | 필드 | 설명 |
|---|---|---|
| ChatRoom | id, categoryId(유니크), name, active | 카테고리당 공개 방 1개 |
| ChatMessage | id, roomId, senderId, content(1~300), status(`ACTIVE`·`HIDDEN`), createdAt | 인덱스 `(roomId, id DESC)`. 메시지 수정은 없음 |

### Report (신고) / Block (차단)
| 엔티티 | 필드 | 설명 |
|---|---|---|
| Report | id, reporterId, targetType(`POST`·`COMMENT`·`SHOWCASE`·`CHAT_MESSAGE`·`USER`), targetId, reason(`SPAM`·`ABUSE`·`ILLEGAL`·`COPYRIGHT`·`COUNTERFEIT_TRADE`·`PRIVACY`·`OTHER`), detail(≤500), status(`PENDING`·`RESOLVED`·`REJECTED`), resolution(`NONE`·`HIDDEN`·`DELETED`·`USER_SUSPENDED`), resolvedBy?, resolvedAt?, resolutionNote? | 유니크 `(reporterId, targetType, targetId)`. 관리자 조치 이력은 `resolution*`과 User 정지 필드로 남기고 별도 감사 로그는 MVP 이후 |
| Block | id, blockerId, blockedId | 유니크 `(blockerId, blockedId)`. 본인 차단 불가 |

### 집계 규칙 (가계부와 목록 합계 공통)
- **총 수집 수** = `OWNED`의 `quantity` 합 (정품·가품·미확인 모두 포함).
- **총 지출** = `OWNED`의 `price × quantity` 합. **가품도 포함**한다. 가품을 빼면 실제로 쓴 돈이 과소 집계되어 가계부의 목적에 어긋나기 때문이다.
- **정품 지출 / 가품 지출 / 미확인 지출** = `OWNED`를 `authenticity`별로 합산한 값. 세 값의 합은 항상 총 지출과 같다. 화면은 총 지출 옆에 "이 중 가품 N원"을 별도 표시한다.
- **월별 지출** = `OWNED`를 `purchasedAt` 월 기준으로 합산하고, 각 월에 `fakeAmount`(가품분)를 함께 반환한다.
- **카테고리별·컬렉션별 비율** = `OWNED`의 수량·금액 합. 컬렉션이 없는 수집품은 "컬렉션 없음"으로 묶는다. 각 항목에 `fakeAmount`를 포함한다.
- **예약 금액** = `PREORDER`의 `price × quantity` 합 (총 지출에 포함하지 않음).
- **위시 예상 금액** = `WISHLIST`의 `price × quantity` 합 (금액 null은 0으로 계산하고 미입력 건수를 별도 표기).
- 상태 규칙: `OWNED`는 `price`·`purchasedAt` 필수, `PREORDER`는 `price` 필수, `WISHLIST`는 둘 다 선택. 정품 여부는 `OWNED`에서만 `GENUINE`·`FAKE`를 고를 수 있고, `WISHLIST`·`PREORDER`는 `UNKNOWN`으로 고정한다. 가품을 위시·예약 대상으로 등록하는 것을 막기 위한 규칙이다.
- 가계부 필터(카테고리·컬렉션)와 수집 기록 목록 합계는 같은 규칙을 쓴다. 가품 집계 방식은 오픈 이슈 9번에서 최종 확인한다.

### 제약·인덱스·한도
- 유니크: `(userId, categoryId, name)`(Collection), `(provider, providerUserId)`(SocialAccount), `lower(nickname)`(User), `slug`(Category).
- 인덱스: `Item(userId, categoryId, collectionId, status)`, `Item(userId, purchasedAt)`, `Post(categoryId, status, id DESC)`, `Showcase(status, likeCount, createdAt)`, `Notice(status, publishedAt)`, `ChatMessage(roomId, id DESC)`, `Report(status, createdAt)`.
- 컬렉션 삭제는 수집품이 없을 때만 허용한다(`409 COLLECTION_NOT_EMPTY`). 수집품 삭제 시 `ItemImage`와 스토리지 객체를 함께 삭제한다.
- 한도 **[가정]**: 회원당 컬렉션 50개, 수집품 2,000건, 수집품당 이미지 5장. 일일 글 20건·자랑 5건·제보 3건·신고 30건, 댓글 분당 10건.

## 6. REST API 명세

기본 주소 `http://localhost:8088`, 접두사 `/api/v1`(OAuth2·WebSocket 엔드포인트는 접두사 밖). 모든 응답은 `ApiResponse<T>` = `{ success, data, error: { code, message } }`. 목록은 `PageResponse<T>` = `{ items, page, size, totalElements, totalPages }`를 `data`에 담는다(채팅 이력만 커서 방식).
메서드·URL·상태 코드·동작을 일치시킨다. `GET`은 조회에만 쓰고, 생성 `POST`→`201`, 전체 수정 `PUT`→`200`, 부분 수정 `PATCH`→`200`, 삭제 `DELETE`→`200 + data: null`이다. 삭제를 `204`로 바꾸려면 `apiRequest`가 본문 없는 성공을 처리하도록 고쳐야 하므로 기본값은 `200`으로 유지한다(오픈 이슈 11번). 사용자 ID는 세션에서만 얻는다.

### 6.1 인증·회원
| 메서드 | URL | 동작 | 성공 | 실패 |
|---|---|---|---|---|
| GET | `/oauth2/authorization/{provider}` | 소셜 로그인 시작(`kakao`·`google`). `ApiResponse` 아님, 302 | 302 | 400 지원하지 않는 제공자 |
| GET | `/login/oauth2/code/{provider}` | 제공자 콜백. 세션 쿠키 발급 후 프런트로 302 | 302 | 로그인 실패 시 `/login?error=` |
| POST | `/auth/logout` | 로그아웃(세션 무효화) | 200 (`data: null`) | 401 |
| GET | `/users/me` | 내 정보(id, nickname, role, status, onboarded, 정지 만료) | 200 | 401 UNAUTHENTICATED |
| PUT | `/users/me/onboarding` | 닉네임 + 약관 동의 일괄 저장 | 200 | 400, 409 NICKNAME_TAKEN |
| PATCH | `/users/me` | 닉네임·소개 부분 수정 | 200 | 400, 401, 409 NICKNAME_TAKEN |
| GET | `/users/nickname-availability` | 쿼리 `nickname` 사용 가능 여부 `{ available }` | 200 | 400 |
| DELETE | `/users/me` | 회원 탈퇴 | 200 (`data: null`) | 401 |

### 6.2 카테고리·컬렉션·수집품
| 메서드 | URL | 동작 | 성공 | 실패 |
|---|---|---|---|---|
| GET | `/categories` | 활성 카테고리 목록(공개) | 200 | - |
| GET | `/collections` | 내 컬렉션 목록(수집품 수, 보유 지출). 쿼리 `categoryId`(선택) | 200 | 401 |
| POST | `/collections` | 생성 | 201 | 400, 404 CATEGORY_NOT_FOUND, 409 DUPLICATE_NAME, 409 LIMIT_EXCEEDED |
| PUT | `/collections/{collectionId}` | 전체 수정 | 200 | 400, 404, 409 |
| DELETE | `/collections/{collectionId}` | 삭제 | 200 (`data: null`) | 404, 409 COLLECTION_NOT_EMPTY |
| GET | `/items` | 내 수집품 목록. 쿼리 `categoryId`, `collectionId`, `status`, `authenticity`(모두 선택, 정확 일치) | 200 | 400 |
| POST | `/items` | 생성(이미지 `images[]` 포함) | 201 | 400 VALIDATION_FAILED, 400 CATEGORY_COLLECTION_MISMATCH, 400 IMAGE_NOT_UPLOADED, 404 |
| GET | `/items/{itemId}` | 단건 조회(이미지 서명 조회 URL 포함) | 200 | 404 ITEM_NOT_FOUND |
| PUT | `/items/{itemId}` | 전체 수정(이미지 목록 교체) | 200 | 400, 404 |
| PATCH | `/items/{itemId}/status` | 상태 전환 `{ status, price?, purchasedAt?, authenticity? }` | 200 | 400(상태별 필수값 누락), 404 |
| DELETE | `/items/{itemId}` | 삭제(이미지 포함) | 200 (`data: null`) | 404 |
| GET | `/ledger/summary` | 가계부. 쿼리 `categoryId`, `collectionId`(선택), `months`(기본 12, 1~24) | 200 | 400, 404 |

- 수집품 목록은 서버가 필터만 처리하고 전체를 반환한다. 검색·정렬·페이지 나누기는 TanStack Table이 클라이언트에서 처리한다. **[가정]** 회원당 2,000건 이하. 초과 시 서버 페이징으로 전환한다(오픈 이슈 12번).
- 컬렉션 목록 응답에 `itemCount`, `ownedSpent`를 포함해 추가 호출 없이 화면을 그린다.

**응답 예시 (`GET /ledger/summary`)**
```json
{
  "success": true,
  "data": {
    "totalOwnedCount": 42,
    "totalSpent": 385000,
    "spentByAuthenticity": { "genuine": 320000, "fake": 45000, "unknown": 20000 },
    "preorderAmount": 48000,
    "wishlistEstimate": 126000,
    "wishlistMissingPriceCount": 2,
    "monthlySpending": [{ "month": "2026-10", "amount": 52000, "fakeAmount": 8000 }],
    "byCategory": [{ "id": 1, "name": "인형", "emoji": "🧸", "color": "rose", "count": 30, "amount": 290000, "fakeAmount": 30000 }],
    "byCollection": [{ "id": 3, "name": "컬렉션 A", "emoji": null, "color": "sky", "count": 12, "amount": 110000, "fakeAmount": 0 }]
  },
  "error": null
}
```
- `monthlySpending`은 데이터가 없는 달도 0으로 채워 `months`개를 항상 반환한다. `byCollection`에는 "컬렉션 없음" 항목(`id: null`)이 포함될 수 있다.

### 6.3 이미지 업로드 (저장소 미정, 서명 URL 방식 권장)
저장소는 오픈 이슈 1번에서 결정한다. 권장안은 **S3 호환 스토리지 + 서명 URL 직접 업로드**이며, 아래 API는 저장소가 바뀌어도 유지되는 계약이다.

| 메서드 | URL | 동작 | 성공 | 실패 |
|---|---|---|---|---|
| POST | `/uploads/presign` | 업로드용 서명 URL 발급. 본문 `{ purpose: "ITEM"\|"SHOWCASE", contentType, sizeBytes }` | 201 `{ uploadUrl, objectKey, expiresAt, requiredHeaders }` | 400 UNSUPPORTED_IMAGE, 400 IMAGE_TOO_LARGE, 403 ACCOUNT_SUSPENDED, 429 RATE_LIMITED |

흐름:
1. 프런트가 파일의 형식·크기를 검사한 뒤 `POST /uploads/presign`을 호출한다.
2. 응답의 `uploadUrl`로 파일을 `PUT`한다. 이 요청은 스토리지로 직접 가므로 `apiRequest`를 쓰지 않고 별도 업로드 유틸에서 처리한다. 서명은 5분 만료, `Content-Type`·`Content-Length`를 서명에 포함한다.
3. 수집품·자랑 저장 요청의 `images: [{ objectKey, sortOrder }]`에 키를 담는다. 서버가 객체 존재, 크기, 형식(매직 바이트), 키 접두사가 본인 것인지(`users/{userId}/`)를 확인하고 연결한다. 실패하면 `IMAGE_NOT_UPLOADED`.
4. 저장에 연결되지 않은 객체는 24시간 뒤 스토리지 수명주기 규칙으로 삭제한다.
5. 수집품 이미지는 비공개이므로 응답에 짧은 만료(10분)의 서명 조회 URL을 넣는다. 자랑방 이미지는 공개 CDN URL을 쓴다. EXIF(위치 정보)는 서버에서 제거한다. **[확인필요]**

### 6.4 커뮤니티·자랑방
| 메서드 | URL | 동작 | 성공 | 실패 |
|---|---|---|---|---|
| GET | `/posts` | 글 목록(공개). 쿼리 `categoryId`, `q`, `page`, `size`, `sort` | 200 | 400 |
| POST | `/posts` | 글 작성 | 201 | 400, 401, 403 ACCOUNT_SUSPENDED, 429 |
| GET | `/posts/{postId}` | 글 상세(`likedByMe` 포함) | 200 | 404 POST_NOT_FOUND |
| PATCH | `/posts/{postId}` | 작성자 수정(제목·본문 부분 수정) | 200 | 400, 403, 404 |
| DELETE | `/posts/{postId}` | 작성자 삭제(소프트) | 200 (`data: null`) | 403, 404 |
| GET | `/posts/{postId}/comments` | 댓글 목록(공개) | 200 | 404 |
| POST | `/posts/{postId}/comments` | 댓글 작성 | 201 | 400, 401, 403, 404 |
| PUT | `/posts/{postId}/like` | 좋아요 설정(멱등) `{ liked, likeCount }` | 200 | 401, 404 |
| DELETE | `/posts/{postId}/like` | 좋아요 해제(멱등) | 200 | 401, 404 |
| GET | `/showcases` | 자랑 목록(공개). 쿼리 `categoryId`, `sort`(`latest`·`popular`), `page`, `size` | 200 | 400 |
| POST | `/showcases` | 자랑 작성(`images[]`, `agreeOwnWork` 필수) | 201 | 400, 401, 403 |
| GET | `/showcases/{showcaseId}` | 자랑 상세 | 200 | 404 SHOWCASE_NOT_FOUND |
| PATCH | `/showcases/{showcaseId}` | 작성자 수정 | 200 | 400, 403, 404 |
| DELETE | `/showcases/{showcaseId}` | 작성자 삭제 | 200 (`data: null`) | 403, 404 |
| GET·POST | `/showcases/{showcaseId}/comments` | 자랑 댓글 목록(200)·작성(201) | 200/201 | 400, 401, 404 |
| PUT·DELETE | `/showcases/{showcaseId}/like` | 좋아요 설정·해제 | 200 | 401, 404 |
| DELETE | `/comments/{commentId}` | 댓글 삭제(작성자) | 200 (`data: null`) | 403, 404 |

### 6.5 공지
| 메서드 | URL | 동작 | 성공 | 실패 |
|---|---|---|---|---|
| GET | `/notices` | 공개 공지 목록. 쿼리 `categoryId`, `tag`, `month`(`YYYY-MM`), `page`, `size` | 200 | 400 |
| GET | `/notices/{noticeId}` | 공지 상세 | 200 | 404 NOTICE_NOT_FOUND |
| POST | `/notice-submissions` | 제보 제출(`PENDING`) | 201 | 400, 401, 403, 429 |
| GET | `/notice-submissions/mine` | 내 제보 목록과 상태 | 200 | 401 |
| GET | `/admin/notice-submissions` | 제보 목록. 쿼리 `status` | 200 | 403 |
| PATCH | `/admin/notice-submissions/{submissionId}/status` | 승인·반려 `{ status: "APPROVED"\|"REJECTED", rejectReason? }`. 승인 시 공지 생성 | 200 | 400(반려 사유 누락), 403, 404, 409 ALREADY_REVIEWED |

- `linkUrl`은 서버에서 `http`·`https`만 허용하고 길이를 제한한다. 제보 제출은 일 3건으로 제한한다. **[가정]**

### 6.6 신고·차단·관리
| 메서드 | URL | 동작 | 성공 | 실패 |
|---|---|---|---|---|
| POST | `/reports` | 신고 접수 `{ targetType, targetId, reason, detail? }` | 201 | 400, 401, 404, 409 ALREADY_REPORTED |
| GET | `/blocks` | 내 차단 목록 | 200 | 401 |
| POST | `/blocks` | 차단 `{ userId }` | 201 | 400(본인), 404, 409 |
| DELETE | `/blocks/{userId}` | 차단 해제 | 200 (`data: null`) | 404 |
| GET | `/admin/reports` | 신고 목록. 쿼리 `status`, `targetType`, `page`, `size` | 200 | 403 |
| GET | `/admin/reports/{reportId}` | 신고 상세(대상 콘텐츠 포함) | 200 | 403, 404 |
| PATCH | `/admin/reports/{reportId}` | 처리 `{ status, resolution, note? }` | 200 | 400, 403, 404 |
| PATCH | `/admin/contents/{targetType}/{targetId}/status` | 콘텐츠 상태 변경 `{ status: "ACTIVE"\|"HIDDEN"\|"DELETED", reason }` (글·댓글·자랑·채팅 메시지) | 200 | 400, 403, 404 |
| GET | `/admin/users` | 회원 목록. 쿼리 `q`, `status`, `page`, `size` | 200 | 403 |
| PUT | `/admin/users/{userId}/suspension` | 정지 설정 `{ until?, reason }`(멱등) | 200 | 400, 403, 404 |
| DELETE | `/admin/users/{userId}/suspension` | 정지 해제 | 200 (`data: null`) | 403, 404 |
| GET | `/admin/categories` | 카테고리 전체(비활성 포함) | 200 | 403 |
| POST | `/admin/categories` | 추가(채팅방 함께 생성) | 201 | 400, 403, 409 |
| PUT | `/admin/categories/{categoryId}` | 이름·이모지·순서·활성 수정 | 200 | 400, 403, 404 |

- 관리자 조치(숨김·삭제·정지)는 사유를 필수로 받고 처리자·시각을 기록한다.
- 관리자 API는 서버에서 `role = ADMIN`을 항상 검증한다. 프런트의 메뉴 숨김은 편의일 뿐이다.

### 6.7 채팅

**REST (이력 조회, 커서 방식)**
| 메서드 | URL | 동작 | 성공 | 실패 |
|---|---|---|---|---|
| GET | `/chat/rooms` | 방 목록(카테고리, 최근 메시지 시각) | 200 | 401 |
| GET | `/chat/rooms/{roomId}/messages` | 이력. 쿼리 `before`(메시지 ID, 이전 이력), `after`(재연결 보충), `size`(기본 50, 최대 100). 차단한 사용자 메시지는 제외 | 200 `{ items, hasMore }` | 401, 404 |

**WebSocket/STOMP**
- 엔드포인트: `ws(s)://{apiHost}/ws` (SockJS 미사용). 프런트는 `env.apiBaseUrl`의 `http`→`ws`로 주소를 만들며 별도 환경 변수를 추가하지 않는다.
- **연결 인증**: 핸드셰이크 요청의 세션 쿠키를 서버 인터셉터가 검증한다(로그인, 온보딩 완료, 정지 아님). `Origin`은 허용 목록과 대조한다. 실패하면 `401`/`403`으로 핸드셰이크를 거부하고, 프런트는 재연결 대신 로그인 화면으로 보낸다. 세션 만료·정지 시 서버가 연결을 끊는다.
- 하트비트: 클라이언트·서버 모두 10초.

| 방향 | 목적지 | 설명 |
|---|---|---|
| 구독 | `/topic/chat.rooms.{roomId}` | 방의 메시지·삭제 이벤트 수신 |
| 구독 | `/user/queue/chat.errors` | 본인에게만 오는 오류(전송 제한 등) |
| 발행 | `/app/chat.rooms.{roomId}.send` | 메시지 전송 |

**메시지 형식 (JSON)**
```json
// 클라이언트 -> 서버 (SEND)
{ "clientMsgId": "b7c1...uuid", "content": "안녕하세요" }

// 서버 -> 방 (MESSAGE 이벤트)
{ "type": "MESSAGE", "id": 1201, "roomId": 3, "clientMsgId": "b7c1...uuid",
  "sender": { "id": 7, "nickname": "수집가", "avatarUrl": null },
  "content": "안녕하세요", "createdAt": "2026-11-29T05:12:00Z" }

// 서버 -> 방 (관리자 숨김)
{ "type": "DELETED", "id": 1201, "roomId": 3 }

// 서버 -> 본인 (/user/queue/chat.errors)
{ "code": "RATE_LIMITED", "message": "메시지를 너무 빠르게 보내고 있어요.", "retryAfterSec": 10 }
```
- 서버는 저장 후에 방으로 발행한다(저장 실패 시 발행하지 않음). `clientMsgId`로 낙관적 표시와 서버 메시지를 맞춘다.
- **도배 방지** **[가정]**: 사용자당 10초에 5건, 같은 내용 연속 3회 이상 차단, 위반 시 60초 전송 제한. 길이는 1~300자.
- **재연결**: 끊기면 1초부터 시작해 2배씩(최대 30초, 지터 포함) 자동 재연결한다. 재연결 후 마지막으로 받은 메시지 ID 이후를 `GET ...messages?after=`로 보충하고 중복 ID는 제거한다. 인증 실패는 재연결하지 않는다. 화면에는 연결 상태 배지를 보인다.
- **차단**: 서버는 이력 조회에서 차단한 사용자 메시지를 제외하고, 실시간 메시지는 클라이언트가 차단 목록으로 숨긴다. **[가정]**
- 단일 서버 인스턴스에서는 내장 브로커로 시작한다. 인스턴스를 늘릴 때는 외부 브로커(Redis 등)가 필요하다. **[확인필요]**

### 6.8 공통 에러 코드
`VALIDATION_FAILED`(400), `CATEGORY_COLLECTION_MISMATCH`(400), `UNSUPPORTED_IMAGE`·`IMAGE_TOO_LARGE`·`IMAGE_NOT_UPLOADED`(400), `UNAUTHENTICATED`(401), `FORBIDDEN`(403), `ACCOUNT_SUSPENDED`(403), `ONBOARDING_REQUIRED`(403), `*_NOT_FOUND`(404), `DUPLICATE_NAME`·`NICKNAME_TAKEN`·`LIMIT_EXCEEDED`·`COLLECTION_NOT_EMPTY`·`ALREADY_REPORTED`·`ALREADY_REVIEWED`(409), `RATE_LIMITED`(429), `INTERNAL_ERROR`(500). 필드 오류는 `error.message`에 요약하고 필드별 상세는 `error.details`(선택 확장)로 둔다. **[확인필요]** 현재 프런트 `ApiErrorBody`에는 `details`가 없다.

### 6.9 인증 방식 (오픈 이슈 2번, 권장안)
권장안은 **HttpOnly 쿠키 세션**이다. Spring Security OAuth2 Client가 로그인과 콜백을 처리하고, 세션 ID를 `HttpOnly; Secure; SameSite=Lax` 쿠키로 내려준다. 세션 저장소는 서버 확장을 고려해 JDBC 또는 Redis 기반 Spring Session을 쓴다. 변경 요청(`POST`·`PUT`·`PATCH`·`DELETE`)은 CSRF 토큰 헤더를 요구한다.
- 선택 이유: 이용 정지·탈퇴를 즉시 반영할 수 있고, WebSocket 핸드셰이크가 같은 쿠키로 인증되며, 토큰이 JS에 노출되지 않는다.
- 전제: 쿠키가 프런트 도메인에서 `proxy.ts`로 읽히고 API 호출에 실려야 하므로 프런트와 API를 같은 사이트(예: `app.` / `api.` 하위 도메인, 쿠키 `Domain` 지정)로 배포하고 CORS는 허용 출처를 명시한다. 개발 환경(`localhost:3000` ↔ `localhost:8088`)은 같은 사이트로 취급된다. **[확인필요]**
- 대안 JWT는 정지·탈퇴 즉시 차단과 폐기가 어렵고 WebSocket에서 토큰 전달 방식을 따로 정해야 한다.

### 6.10 프런트 API 계층 파일 구성
```
types/       api.ts(PageResponse 추가), user.ts(재정의), category.ts, collection.ts, item.ts,
             ledger.ts, post.ts, showcase.ts, notice.ts, chat.ts, report.ts, upload.ts
lib/api/     client.ts(수정), auth.ts, users.ts(재작성), categories.ts, collections.ts, items.ts,
             ledger.ts, uploads.ts, posts.ts, showcases.ts, notices.ts, reports.ts, blocks.ts,
             admin.ts, chat.ts
lib/chat/    chat-client.ts(STOMP 연결·재연결·구독)
hooks/       use-current-user(폴백 없음), use-categories, use-collections, use-items,
             use-ledger-summary, use-posts, use-showcases, use-notices, use-chat-room,
             각 도메인의 mutation 훅 (읽기 화면만 useFallbackQuery)
lib/mock/    categories.ts, collections.ts, items.ts, ledger.ts, posts.ts, showcases.ts, notices.ts
lib/validations/  item-form.ts, collection-form.ts, profile-form.ts, post-form.ts,
                  showcase-form.ts, notice-form.ts, report-form.ts, chat-message.ts, image-rules.ts
```
- 조회 훅은 `useFallbackQuery`, 쓰기는 `useMutation` 후 관련 `queryKey` 무효화. 쿼리 키 예: `["items", filters]`, `["collections"]`, `["ledger", filters]`, `["posts", categoryId, page]`, `["me"]`.
- 폴백은 읽기 화면(홈 미리보기, 공지·자랑·게시판 목록, 내 수집 기록, 컬렉션 관리, 가계부)에만 쓰고, 폴백 상태에서는 저장·삭제·좋아요 버튼을 비활성화한다. `GET /users/me`, 채팅, 모든 쓰기에는 폴백이 없다. 401은 폴백하지 않고 로그인으로 보낸다.
- 샘플 데이터의 이름은 "컬렉션 A", "수집품 1", "닉네임 A" 같은 중립 표현만 쓴다.

## 7. 프런트 타입 및 폼 검증 규칙

### 타입
```ts
// types/item.ts
export type ItemStatus = "OWNED" | "WISHLIST" | "PREORDER";
export type Authenticity = "GENUINE" | "FAKE" | "UNKNOWN";

export type ItemImage = {
  id: number;
  url: string; // 서명 조회 URL(만료됨). 화면에서 캐시하지 않는다
  sortOrder: number;
};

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

// types/user.ts
export type UserRole = "USER" | "ADMIN";
export type UserStatus = "ACTIVE" | "SUSPENDED";
export type CurrentUser = {
  id: number;
  nickname: string | null; // 온보딩 전에는 null
  avatarUrl: string | null;
  role: UserRole;
  status: UserStatus;
  suspendedUntil: string | null;
  onboarded: boolean;
};

// types/api.ts (추가)
export type PageResponse<T> = {
  items: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
};

// types/ledger.ts
export type LedgerSummary = {
  totalOwnedCount: number;
  totalSpent: number;
  spentByAuthenticity: { genuine: number; fake: number; unknown: number };
  preorderAmount: number;
  wishlistEstimate: number;
  wishlistMissingPriceCount: number;
  monthlySpending: { month: string; amount: number; fakeAmount: number }[];
  byCategory: RatioItem[];
  byCollection: RatioItem[];
};
export type RatioItem = {
  id: number | null; // 컬렉션 없음 = null
  name: string;
  emoji: string | null;
  color: ColorKey;
  count: number;
  amount: number;
  fakeAmount: number;
};

// types/chat.ts
export type ChatSender = { id: number; nickname: string; avatarUrl: string | null };
export type ChatEvent =
  | { type: "MESSAGE"; id: number; roomId: number; clientMsgId: string | null;
      sender: ChatSender; content: string; createdAt: string }
  | { type: "DELETED"; id: number; roomId: number };
```
- `Category`, `Collection`(`categoryId`, `itemCount`, `ownedSpent`), `Post`, `Comment`, `Showcase`, `Notice`, `NoticeSubmission`, `Report` 타입은 섹션 5 필드와 같은 이름으로 정의한다.
- 요청 DTO는 `Item`에서 `id`, `images`, `createdAt`, `updatedAt`을 빼고 `images: { objectKey; sortOrder }[]`를 더한 형태이며 Zod 스키마에서 `z.infer`로 만든다.
- `color`는 임의 HEX 대신 팔레트 키만 허용한다. 색상 값은 `globals.css`의 `@theme` 토큰으로 정의해 다크 배경 대비를 보장한다.

### 검증 규칙 (Zod, 서버도 같은 규칙을 Bean Validation으로 적용)

| 필드 | 규칙 | 오류 메시지 |
|---|---|---|
| 닉네임 | trim, 2~12자, 한글·영문·숫자·`_`만, 예약어(`관리자`, `운영자`, `admin`) 불가, 대소문자 무시 중복 불가 | "닉네임은 2~12자의 한글, 영문, 숫자, _만 쓸 수 있어요." |
| 소개 | 최대 100자 | - |
| 약관·방침 동의 | 둘 다 `true` | "필수 약관에 동의해 주세요." |
| 컬렉션 name | trim, 1~30자 | "이름은 1~30자로 입력해 주세요." |
| emoji | 비어 있거나 이모지 1개 (`Intl.Segmenter`로 글자 단위 1개 검사) | "이모지는 1개만 입력할 수 있어요." |
| color | 팔레트 키 12종 중 하나 | "색상을 선택해 주세요." |
| 수집품 name | trim, 1~100자 | "수집품 이름을 입력해 주세요." |
| categoryId | 필수 | "카테고리를 선택해 주세요." |
| collectionId | 선택. 카테고리 변경 시 null로 초기화 | - |
| status | `OWNED`·`WISHLIST`·`PREORDER` | "상태를 선택해 주세요." |
| authenticity | `GENUINE`·`FAKE`·`UNKNOWN`. 위시·예약은 `UNKNOWN`만 | "위시·예약 상태에서는 정품·가품을 지정할 수 없어요." |
| authenticityNote | 최대 300자 | - |
| price | 정수, 0~100,000,000, 빈 값은 null | "금액은 0원 이상 정수로 입력해 주세요." |
| quantity | 정수, 1~999, 기본 1 | "수량은 1~999 사이로 입력해 주세요." |
| purchasedAt | `YYYY-MM-DD`, 오늘 이후 불가(`OWNED`) | "구매일은 오늘 이전이어야 해요." |
| store | 최대 50자 | - |
| memo | 최대 500자 | - |
| 이미지 개수 | 수집품 0~5장, 자랑 1~5장 | "이미지는 최대 5장까지 올릴 수 있어요." / "이미지를 1장 이상 올려 주세요." |
| 이미지 형식 | `image/jpeg`, `image/png`, `image/webp` (GIF·SVG 불가) | "JPG, PNG, WebP 형식만 올릴 수 있어요." |
| 이미지 용량 | 수집품 장당 5MB 이하, 자랑 장당 10MB 이하 **[가정]** | "이미지는 5MB 이하만 올릴 수 있어요." |
| 글 제목 / 본문 | trim, 1~100자 / 1~5,000자 | "제목을 입력해 주세요." / "내용을 입력해 주세요." |
| 댓글 | trim, 1~500자 | "댓글을 입력해 주세요." |
| 자랑 제목 / 설명 | trim, 1~100자 / 최대 1,000자 | - |
| 자랑 저작권 동의 | `true` 필수 | "직접 만든 작품임에 동의해 주세요." |
| 공지 제보 제목 / 본문 | trim, 1~100자 / 1~3,000자 | - |
| 컬렉션 태그 | 선택, 최대 30자 | - |
| 이벤트 일자 | `YYYY-MM-DD`, 종료일은 시작일 이후 | "종료일은 시작일 이후여야 해요." |
| 링크 | 선택, `http`·`https`, 최대 500자 | "http 또는 https 주소를 입력해 주세요." |
| 채팅 메시지 | trim 후 1~300자 | "메시지를 입력해 주세요." |
| 신고 사유 / 상세 | enum 필수 / 최대 500자 | "신고 사유를 선택해 주세요." |
| 정지 사유 / 반려 사유 | 필수, 1~200자 | "사유를 입력해 주세요." |

수집품 폼의 조건부 규칙은 `superRefine`으로 처리한다.
```ts
// lib/validations/image-rules.ts
export const IMAGE_RULES = {
  item: { maxCount: 5, maxBytes: 5 * 1024 * 1024 },
  showcase: { maxCount: 5, maxBytes: 10 * 1024 * 1024 },
  mimeTypes: ["image/jpeg", "image/png", "image/webp"],
} as const;

// lib/validations/item-form.ts (골격)
export const itemFormSchema = z
  .object({
    name: z.string().trim().min(1, "수집품 이름을 입력해 주세요.").max(100),
    categoryId: z.number("카테고리를 선택해 주세요."),
    collectionId: z.number().nullable(),
    status: z.enum(["OWNED", "WISHLIST", "PREORDER"], "상태를 선택해 주세요."),
    authenticity: z.enum(["GENUINE", "FAKE", "UNKNOWN"], "정품·가품 여부를 선택해 주세요."),
    authenticityNote: optionalText(300),
    price: z.number().int().min(0).max(100_000_000).nullable(),
    quantity: z.number().int().min(1).max(999),
    purchasedAt: z.string().nullable().transform(emptyToNull),
    store: optionalText(50),
    memo: optionalText(500),
    images: z
      .array(z.object({ objectKey: z.string().min(1), sortOrder: z.number().int().min(0) }))
      .max(IMAGE_RULES.item.maxCount, "이미지는 최대 5장까지 올릴 수 있어요."),
  })
  .superRefine((v, ctx) => {
    if (v.status !== "WISHLIST" && v.price === null) {
      ctx.addIssue({ code: "custom", path: ["price"], message: "보유·예약 수집품은 금액을 입력해 주세요." });
    }
    if (v.status === "OWNED" && v.purchasedAt === null) {
      ctx.addIssue({ code: "custom", path: ["purchasedAt"], message: "보유 수집품은 구매일을 입력해 주세요." });
    }
    if (v.status !== "OWNED" && v.authenticity !== "UNKNOWN") {
      ctx.addIssue({ code: "custom", path: ["authenticity"], message: "위시·예약 상태에서는 정품·가품을 지정할 수 없어요." });
    }
  });

// 파일 선택 단계의 검증 (업로드 전)
export function validateImageFile(file: File, purpose: "item" | "showcase"): string | null {
  if (!(IMAGE_RULES.mimeTypes as readonly string[]).includes(file.type)) {
    return "JPG, PNG, WebP 형식만 올릴 수 있어요.";
  }
  if (file.size > IMAGE_RULES[purpose].maxBytes) {
    return `이미지는 ${IMAGE_RULES[purpose].maxBytes / 1024 / 1024}MB 이하만 올릴 수 있어요.`;
  }
  return null;
}
```
- 빈 문자열은 제출 시 `null`로 변환한다. 문자열은 항상 null·빈 값을 먼저 확인한 뒤 다룬다.
- 상태를 `WISHLIST`·`PREORDER`로 바꾸면 정품 여부를 `UNKNOWN`으로 되돌리고 선택을 비활성화한다.
- Select·날짜·체크박스는 `Controller`로 연결한다. 중복(409)은 서버 응답을 받아 해당 필드에 `setError`로 표시한다. 삭제·탈퇴는 항상 확인 `Dialog`를 거친다.
- 클라이언트 검증은 편의이고, 서버가 형식·크기·권한·개수를 다시 검증한다.

## 8. 비기능 요구사항

**반응형 (모바일 우선)**
- 기준 폭 360px부터 가로 스크롤 없음. 사이드바는 lg 미만에서 시트로 전환(기존 `MobileNav` 활용).
- 수집 기록은 md 미만에서 카드 목록, md 이상에서 테이블. 필터 바는 모바일에서 `Sheet`로 접는다.
- 터치 대상 최소 44×44px. 등록 폼은 한 열 레이아웃, 숫자 입력은 `inputMode="numeric"`. 채팅 입력창은 모바일 키보드가 올라와도 가려지지 않아야 한다.

**접근성**
- 본문 텍스트 대비 4.5:1 이상, 큰 글자·UI 컨트롤·그래픽 3:1 이상. 4.1의 토큰 값을 구현 후 실측한다.
- 색상만으로 의미를 전달하지 않는다. 정품 여부·상태 배지는 항상 텍스트("가품", "보유")와 함께 표시한다.
- 모든 입력에 `Label`(`Field`) 연결, 오류는 `aria-invalid`와 연결된 메시지로 제공. 포커스 링은 항상 보인다.
- 차트는 요약 문장과 "표로 보기"를 제공한다. 채팅 새 메시지는 `aria-live="polite"`로 알리되 과도한 낭독을 피하려고 본인 메시지는 제외한다.
- `Dialog`·`Sheet`의 포커스 트랩과 ESC 닫기를 유지하고, 키보드만으로 목록 필터·정렬·행 이동이 가능해야 한다.

**성능**
- 수집품 2,000건에서 검색 입력→목록 갱신 100ms 이내(클라이언트 처리), 검색은 300ms 디바운스.
- 가계부 집계는 서버에서 처리하고 응답은 50KB 이하. Recharts 차트는 동적 import로 분리한다.
- 쿼리 `staleTime` 60초 유지, 쓰기 성공 시 관련 키만 무효화. 로딩은 `Skeleton`으로 레이아웃 이동 없이 표시.
- 이미지는 `next/image` 또는 `loading="lazy"`와 고정 비율 박스로 레이아웃 이동을 막는다. 업로드 전 클라이언트에서 긴 변 2,048px로 축소하는 것을 검토한다. **[확인필요]**
- 채팅은 화면에 최근 200건만 유지하고 이전 이력은 요청 시 불러온다.

**안정성**
- 백엔드 미연결 시 읽기 화면은 샘플 폴백(F082), 쓰기는 비활성화. 모든 오류는 `ApiError`로 통일해 토스트 또는 인라인 메시지로 표시한다.
- 채팅 연결 오류는 폴백하지 않고 연결 상태를 그대로 보여 준다(`useHealthCheck`와 같은 원칙).

## 9. 저작권·법적·운영

다음은 서비스 정책 초안이다. 법적 효력이 있는 문서는 출시 전 전문가 검토가 필요하다. **[확인필요]**

**기본 원칙(유지)**
- 공식 이미지·로고·캐릭터 일러스트·공식 상품 사진을 서비스가 제공하거나 번들에 포함하지 않는다. 서비스 UI는 텍스트, 숫자, 일러스트, 이모지, 아이콘, 팔레트 색상만 쓴다.
- 서비스명, 도메인, 메타데이터(title, description, keywords, OG), 저장소 이름, 샘플 데이터에 특정 IP·브랜드 명칭을 쓰지 않는다. 사용자가 입력한 컬렉션·태그 이름과 게시물은 사용자 콘텐츠이며, 서비스가 임의로 가공해 홍보 문구로 쓰지 않는다.
- 비공식 고지(F080): "본 서비스는 개인이 만든 비공식 프로젝트이며, 어떤 원작·브랜드·권리자와도 관련이 없습니다. 상표와 저작물은 각 권리자에게 귀속됩니다." 홈과 푸터(`SiteFooter`)에 상시 표시한다.

**업로드 약관 (자랑방·수집품 이미지)**
- 자랑방에는 **본인이 직접 만든 저작물**만 올릴 수 있다. 업로드 시 필수 체크박스로 동의를 받고 동의 시각을 기록한다.
- 팬아트 등 2차 창작물은 원저작물 권리자의 권리를 침해하지 않을 책임이 게시자에게 있다. 서비스는 이를 보증하지 않으며, 상업적 판매·유료 배포를 위한 게시를 금지한다.
- 타인이 만든 이미지, 공식 이미지, 타인의 사진을 무단 업로드할 수 없다. 수집품 이미지는 비공개이며 본인이 촬영한 사진을 원칙으로 한다.
- 이용자가 올린 콘텐츠의 저작권은 이용자에게 있고, 서비스는 운영에 필요한 범위(저장·표시·썸네일 생성)에서만 이용한다. 수집 기록 이미지는 어디에도 공개하지 않는다.

**권리자 요청 신고·삭제 절차**
1. 접수: `/legal/copyright`에 안내한 전용 연락처(이메일)와 서비스 내 신고(사유 `COPYRIGHT`)로 받는다. 권리자·대상 URL·권리 소명을 요구한다.
2. 임시 조치: 접수 후 영업일 기준 24시간 안에 대상 콘텐츠를 `HIDDEN` 처리한다. **[가정]**
3. 통지: 게시자에게 사유를 알리고 이의 제기 기회를 준다.
4. 확정: 이의가 없거나 권리 침해가 확인되면 삭제하고, 반복 위반자는 정지한다. 이의가 타당하면 복원한다.
5. 기록: 접수·처리 이력을 보관한다. 관련 법령(저작권법상 복제·전송 중단 요청 절차 등)에 맞는지 출시 전 검토한다. **[확인필요]**

**가품 유통 조장 금지**
- 개인이 자신의 수집품을 "가품"으로 기록하는 것은 허용한다(가계부 정확성 목적).
- 가품의 판매·구매·알선·홍보·제작 방법 공유는 커뮤니티, 자랑방, 채팅, 공지 제보에서 금지한다. 신고 사유 `COUNTERFEIT_TRADE`로 처리하고 위반 시 콘텐츠 삭제·이용 정지한다.
- 서비스에는 거래·판매 기능이 없다. 가품을 위시·예약으로 등록하는 것도 막는다(섹션 5 규칙).
- 공지 제보의 링크는 승인 전에 관리자가 확인한다.

**개인정보**
- 수집 항목 **[확인필요]**: 소셜 제공자의 고유 ID, 닉네임, 프로필 이미지 URL, 이메일(제공·동의 시), 이용 기록(접속 로그), 서비스 내 작성 콘텐츠, 채팅 로그, 신고·제재 기록. 이메일은 제공자별 동의 항목 설정에 따라 받지 못할 수 있으므로 필수로 쓰지 않는다.
- 보관 기간 **[가정]**: 채팅 메시지 90일 후 삭제(신고가 접수된 메시지는 처리 완료 후 1년), 신고·제재 기록 1년, 접속 로그는 법령이 정한 기간. 정확한 기간은 오픈 이슈 5번에서 확정한다.
- 탈퇴 시: 계정·소셜 연결·수집 기록·이미지(스토리지 객체 포함)를 즉시 삭제한다. 공개 콘텐츠(글·댓글·자랑·채팅)는 탈퇴 전에 삭제할 수 있다고 안내하고, 남은 것은 작성자를 "탈퇴한 사용자"로 익명화한다. **[가정]**
- 이용약관과 개인정보처리방침을 작성해 가입(온보딩) 전에 동의받아야 한다. 약관 개정 시 버전을 올리고 재동의를 받는다.
- 만 14세 미만 가입 처리와 콘텐츠 연령 정책은 오픈 이슈 10번에서 정한다.
- 비공식 고지, 약관, 방침은 서비스 소개 화면(홈)과 푸터에서 항상 접근할 수 있어야 한다.

**운영**
- 신고 처리 목표 시간(SLA)은 오픈 이슈 6번에서 정한다. 권리자 요청은 위 24시간 기준을 따른다.
- 이용 정지는 사유와 기간을 사용자에게 안내한다. 이의 제기는 이메일로 받는다.
- 광고·유료화는 이번 범위에서 결정하지 않고 수익 모델 오픈 이슈(4번)로 둔다. 도입한다면 약관·방침과 광고 노출 정책을 먼저 고친다.

## 10. 개발 단계별 로드맵

| 단계 | 내용 | 완료 기준 |
|---|---|---|
| **M0 기반** (일부 완료) | 완료: 타입·Zod·mock·화면 뼈대. 남은 작업: 서비스명 변경, 다크 고정 테마·토큰, 다크 홈(F083, F080), 라우트 `/my/*` 재배치, 앱 셸 그룹화, `apiRequest`에 `credentials`·CSRF·401 처리, `useFallbackQuery` 조건 수정, 인증 골격(`proxy.ts`, `use-current-user`), 백엔드 프로젝트·`ApiResponse`·전역 예외 처리 | `lint`·`tsc`·`build` 통과, 홈이 4.1 와이어프레임대로 표시, 비회원이 `/my/*` 접근 시 `/login`으로 이동 |
| **M1 로그인·프로필** | F020, F021, F022, F081(약관·방침 초안). 카카오·구글 OAuth2, 세션, 온보딩, 프로필, 탈퇴, 정지 상태 처리 | 두 제공자로 로그인·로그아웃·탈퇴 가능, 온보딩 미완료 시 우회 불가, 세션 쿠키가 HttpOnly |
| **M2 수집 기록** | F001~F005, F006, 이미지 업로드(서명 URL), 정품·가품. 카테고리 시드, 컬렉션 관리, 목록·필터·검색·정렬 | 모바일에서 30초 내 등록, 이미지 5장 업로드·삭제, 타인 데이터 접근 시 404, 한도·형식 검증 서버에서도 동작 |
| **M3 가계부** | F010~F012. 요약 카드, 월별·비율 차트, 가품 분리 표시, 표 대체, 빈 상태 | 집계 규칙(섹션 5)과 목록 합계 일치, 정품+가품+미확인 = 총 지출 |
| **M4 공지방+관리자** | F040, F041, F042, F073. 관리자 셸(`/admin`), 역할 검사, Notion 공지 연동(운영진 공지, Next.js 서버 읽기 전용), 제보 승인·반려, 카테고리 관리 | 제보→승인→공개 공지 노출 확인, 일반 회원의 관리자 API 호출은 403 |
| **M5 커뮤니티+자랑방+모더레이션** | F030, F031, F032, F050, F070, F071, F072. 신고·숨김·삭제·정지, 저작권 안내 페이지, 권리자 요청 절차 | 신고→숨김 처리→일반 응답에서 제외, 정지 회원 쓰기 차단, 모더레이션 없이 공개되는 경로 없음 |
| **M6 채팅** | F060, F061, F062. STOMP 서버·클라이언트, 이력 조회, 도배 방지, 차단, 채팅 메시지 신고·숨김 연동 | 두 브라우저 간 실시간 송수신, 서버 재시작 후 자동 재연결과 누락 보충, 정지·로그아웃 시 연결 종료 |
| **M7 운영 준비** | 이용약관·개인정보처리방침 확정, 채팅 로그 보관 기간 삭제 작업, 모니터링·로그, 접근성·대비 실측, 실기기 확인, 배포(프런트·백엔드·스토리지·도메인) | 섹션 8·9 체크리스트 통과, 법적 문서 검토 완료, 운영 환경 폴백 정책 확정 |

의존 관계: 인증(M1)은 이후 모든 단계의 전제이고, 관리자 기반(M4)은 신고·정지(M5)와 채팅 숨김(M6)의 전제이며, 이미지 업로드(M2)는 자랑방(M5)이 재사용하므로 저장소는 M2 시작 전에 확정한다.

백엔드(Spring Boot)와 프런트를 병행한다. 각 단계에서 백엔드 API를 먼저 열고 프런트가 붙으며, 백엔드가 아직 없을 때만 mock으로 먼저 진행한다. mock 폴백은 읽기 화면에 한정하고, 인증·쓰기·채팅은 실제 백엔드 연동으로만 검증한다. 각 단계 종료 시 `code-reviewer` 서브에이전트 리뷰를 거친다.

구현 시 주의: `cacheComponents: true` 환경에서 동적 라우트 `params`·`useSearchParams`·쿠키 의존 화면은 `Suspense` 경계가 필요할 수 있으므로 `node_modules/next/dist/docs/`의 가이드를 먼저 확인한다. **[확인필요]**

## 11. 오픈 이슈

| # | 이슈 | 현재 가정·선택지 |
|---|---|---|
| 1 | 이미지 저장소 | **미정.** 권장안은 S3 호환 스토리지 + 서명 URL 직접 업로드(섹션 6.3). 대안: 서버 로컬 디스크(단일 서버·백업 부담, 비권장). 선택 시 비용, CDN, 수명주기, EXIF 제거 방식 확정 필요. M2 시작 전 결정 |
| 2 | 인증 방식: 세션 vs JWT | 권장안은 HttpOnly 쿠키 세션(섹션 6.9). 프런트·API 도메인 구성(같은 사이트 여부)과 CSRF 처리 확정 필요 |
| 3 | 서비스명 '콜렉터즈' 상표·도메인 | 상표 검색, 도메인·앱 이름 충돌, 소셜 로그인 앱 등록명 확인 필요 |
| 4 | 수익 모델 | 미정(광고, 유료 기능, 후원 등). 도입 시 약관·방침, 광고 노출 기준, 콘텐츠 정책 재검토. 결정 전까지 UI에 광고 영역을 두지 않는다 |
| 5 | 채팅 로그 보관 기간 | 가정 90일(신고 건은 처리 후 1년). 법령·개인정보 방침과 맞는지 확인, 삭제 배치 주기 결정 |
| 6 | 신고 처리 SLA | 가정: 일반 신고 영업일 기준 48시간, 권리자 요청 24시간 내 임시 조치. 운영 인력이 감당 가능한지 확인 |
| 7 | 사용자 정의 카테고리 | MVP 이후. 도입 시 승인·중복 병합, 카테고리 채팅방 생성 정책 필요 |
| 8 | 소셜 로그인 제공 정보 | 이메일 수집 가능 여부(제공자 동의 항목·검수), 계정 병합 정책(현재 자동 병합 없음) |
| 9 | 가품 지출 집계 방식 | 권장: 총 지출에 포함하고 가품분을 별도 표시. 대안: 제외 또는 가계부에서 포함·제외 토글 제공 |
| 10 | 콘텐츠 연령 정책 | 만 14세 미만 가입 허용 여부(가정: 만 14세 이상만), 성인 콘텐츠·잔혹 표현 기준, 자랑방 NSFW 처리 |
| 11 | 삭제 응답 204 vs 200 | 기본 `200 + data: null`. 204를 쓰려면 `apiRequest`가 본문 없는 응답을 처리하도록 수정 필요 |
| 12 | 수집품 규모 한계 | 회원당 2,000건 이하는 클라이언트 처리. 초과 시 서버 페이징·정렬·검색(`GET /items?page&size&sort&q`)으로 전환 |
| 13 | 기존 `/dashboard` 라우트 처리 | `/my/*` 재배치 채택(권장), 리디렉션 없음. 배포 이력·외부 링크가 생기면 `redirects` 설정 검토 |
| 14 | 색상 팔레트·포인트 색 대비 | 포인트 색(앰버 가정)과 12색 팔레트를 `#0a0a0a` 위에서 실측 후 조정 |
| 15 | 운영 환경의 샘플 폴백 | 가정: 개발·스테이징에서만 폴백, 운영은 오류 화면. 실제 사용자에게 샘플이 사실처럼 보이는 문제를 피하기 위함 |
| 16 | 동적 라우트 `Suspense` | `cacheComponents` 환경에서 `params`·`useSearchParams`·쿠키 사용 화면의 경계 위치 확인 |
| 17 | 브레드크럼 동적 라벨 | `[itemId]`·`[noticeId]` 같은 조각을 어떻게 라벨로 채울지 확인 |
| 18 | 공개 화면 SEO·캐싱 | 공지·자랑·커뮤니티 읽기를 서버 렌더링(SEO)할지, 현재처럼 클라이언트 쿼리로 둘지 |
| 19 | 채팅 확장 | 단일 인스턴스 내장 브로커로 시작. 다중 인스턴스 시 외부 브로커, 방당 동시 접속 한도 결정 |
| 20 | 다중 통화 | KRW 고정. 해외 구매 수집품의 환산 방식 미정 |
| 21 | 구매일 없는 보유 수집품 | 현재 필수. 과거 수집품 일괄 등록이 불편하면 "구매일 미상" 허용 + 월별 차트 제외로 완화 |
| 22 | 위시리스트 금액 미입력 | 0원 처리 + 미입력 건수 표기로 가정 |
| 23 | 태그(F007) 유지 여부 | 기존 `Tag` 자산을 보류 중. MVP 후 필요 없다고 판단되면 관련 코드·타입 삭제 |
| 24 | 관리자 지정·감사 로그 | 현재 DB 시드로만 지정, 조치 이력은 `Report`·정지 필드로 대체. 운영자가 늘면 관리자 지정 화면과 감사 로그 필요 |
| 25 | 운영진 공지 출처(Notion) | 운영진 공지는 Notion DB에서 Next.js 서버가 읽기 전용으로 가져오고(토큰은 서버 전용 환경 변수 `NOTION_API_KEY`·`NOTION_NOTICE_DATABASE_ID`), 제보 공지는 백엔드 `GET /notices`와 서버에서 병합한다. 제보 승인분을 Notion에 쓰는 안은 제외. 장애 시 폴백은 15번 정책을 따름 |
