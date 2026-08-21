# wedding-calc — 웨딩 축의금 정산 앱

## 개요
결혼식 축의금(이름 + 금액, 선택적으로 관계·메모)을 기록하고 정산하는 단일 페이지 웹앱. 서버/DB 없이 브라우저에만 데이터를 저장하는 완전 클라이언트 사이드 앱이다.

## 디자인 톤
종이빛 팔레트(따뜻한 아이보리 배경, 골드/로즈 포인트)와 세리프 헤딩(금액·타이틀)을 사용하는 청첩장/장부 느낌의 미니멀 UI. `lib/format.ts`의 `formatWon`으로 금액을 만/억 단위 한글 표기(예: `75만원`, `1억 500만원`)로 표시한다.

## 스택
- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- 별도 상태관리 라이브러리 없이 React state + localStorage로 충분

## 데이터 저장
- **localStorage** 사용 (IndexedDB는 이 앱 규모에는 과함). 브라우저에만 저장되고 서버로 전송되지 않음.
- 데이터 모델: `{ id: string, name: string, amount: number, relation?: string, memo?: string, createdAt: number }[]`
- 앱 로드 시 localStorage에서 읽고, 변경될 때마다 저장.
- `window`/`localStorage` 접근은 클라이언트 컴포넌트(`"use client"`)에서만, `useEffect` 등으로 SSR 하이드레이션 이슈 방지.

## 페이지 구조 (단일 페이지, 스크롤 없음)
화면을 3개 영역으로 나눈 고정 레이아웃 (뷰포트 높이에 맞춤, `h-screen` 등):

1. **상단 요약**
   - 총 축의금 합계
   - 총 인원 수
   - 금액은 민감정보이므로 기본적으로 마스킹(`***,***원` 등) 처리하고, 토글 버튼으로 표시/숨김 전환

2. **중단 입력 영역**
   - 필수: 이름, 금액. 선택: 관계(가족·친척/친구/직장/지인/기타 중 선택), 메모
   - 최소한의 검증만: 이름 비어있지 않음, 금액은 0 이상 숫자

3. **하단 명단 (페이지네이션)**
   - 이름(+관계 태그, 메모) + 금액 리스트, 페이지네이션으로 넘김 (스크롤 없이 페이지당 고정 행 수)
   - 금액 표시는 상단 토글 상태를 따름 (숨김 시 명단의 금액도 마스킹)
   - 각 행에 수정/삭제 기능 — 둘 다 실행 전 확인 모달(`ConfirmModal`)을 거침

## 기능 요구사항
- 이름 + 금액(+선택적 관계/메모) 입력/추가
- 항목 삭제, 수정 — 둘 다 확인 모달 필수
- 총합/인원수 자동 계산
- 금액 표시 토글 (기본값: 숨김)
- CSV export (이름, 금액, 관계, 메모, 등록일시 컬럼). 파일명에 날짜 포함 권장 (`wedding-calc-2026-08-21.csv`)
- 중복 이름 입력 허용 (동명이인 있을 수 있음) — 관계/메모로 구분 가능
- 전체 초기화 기능은 두지 않는다 (실수 삭제 위험이 커서 제외하기로 결정)

## 디자인 원칙
- 꼭 필요한 정보만 노출하는 미니멀한 UI
- 스크롤 없는 단일 화면 — 반응형보다 고정 레이아웃 우선, 컨텐츠가 넘치면 페이지네이션/축약으로 해결
- 금액은 민감정보라는 전제하에 항상 기본 마스킹 상태로 시작
- 수정/삭제처럼 되돌리기 어려운 동작은 항상 확인 모달을 거친다

## 하지 말아야 할 것
- 서버 API, DB, 인증 등 서버 연동 추가 금지 — 완전히 클라이언트 로컬 앱으로 유지
- 스크롤이 생기는 레이아웃, 여러 페이지/라우팅 추가 금지
- 이름/금액/관계/메모 외 추가 입력 필드(전화번호, 축하 메시지 등) 금지 — 사용자가 명시적으로 요청할 때만 추가
- 전체 초기화 버튼 추가 금지 (의도적으로 제외됨)

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
