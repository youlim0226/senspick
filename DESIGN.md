---
version: alpha
name: Senspick
description: 2030을 위한 AI 선물 컨시어지 "피키"의 모바일 웹 디자인 시스템
colors:
  primary: "#0066FF"
  on-primary: "#FFFFFF"
  brand: "#0066FF"
  on-brand: "#FFFFFF"
  brand-strong: "#0052CC"
  brand-subtle: "#EAF1FF"
  danger: "oklch(0.577 0.245 27.325)"
  danger-text: "oklch(0.505 0.213 27.518)"
  danger-subtle: "#FDE6E7"
  muted: "oklch(0.97 0 0)"
  on-muted: "oklch(0.556 0 0)"
  background: "#FFFFFF"
  surface: "#F5F5F5"
  border: "oklch(0.922 0 0)"
  line: "#E6E3DC"
  text: "#16161A"
  text-secondary: "#3F3F46"
  text-muted: "#76746E"
  text-subtle: "#C9C6BE"
  fill-neutral: "#EDEBE5"
  inverse: "#16161A"
  on-inverse: "#FFFFFF"
  disabled: "#DBDBDB"
  on-disabled: "#777777"
typography:
  title:
    fontFamily: Pretendard
    fontSize: 28px
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: -0.025em
  heading:
    fontFamily: Pretendard
    fontSize: 20px
    fontWeight: 800
    lineHeight: 1.3
  subheading:
    fontFamily: Pretendard
    fontSize: 18px
    fontWeight: 800
    lineHeight: 1.3
  body-lg:
    fontFamily: Pretendard
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  body-md:
    fontFamily: Pretendard
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.4
  body-sm:
    fontFamily: Pretendard
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
  caption:
    fontFamily: Pretendard
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.4
  label-lg:
    fontFamily: Pretendard
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.2
  label-md:
    fontFamily: Pretendard
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.2
  label-sm:
    fontFamily: Pretendard
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.2
  ui-label:
    fontFamily: Pretendard
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.2
rounded:
  sm: 8px
  md: 12px
  lg: 12px
  xl: 20px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  page-margin: 20px
  section: 36px
  app-width: 430px
components:
  button-brand:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.on-brand}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: 18px 24px
  button-brand-disabled:
    backgroundColor: "{colors.disabled}"
    textColor: "{colors.on-disabled}"
  button-outline:
    backgroundColor: "{colors.background}"
    textColor: "{colors.brand}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: 16px 24px
  button-toggle:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 12px 24px
  button-toggle-selected:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.on-brand}"
  button-brand-subtle:
    backgroundColor: "{colors.brand-subtle}"
    textColor: "{colors.brand-strong}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 12px 24px
  chip:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 8px 16px
  chip-selected:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.on-brand}"
  card:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    rounded: "{rounded.xl}"
    padding: 16px
  chip-selected-secondary:
    backgroundColor: "{colors.brand-subtle}"
    textColor: "{colors.brand-strong}"
  chip-selected-neutral:
    backgroundColor: "{colors.fill-neutral}"
    textColor: "{colors.text-secondary}"
  tag:
    backgroundColor: "{colors.fill-neutral}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.sm}"
    padding: 4px 10px
  tag-brand:
    backgroundColor: "{colors.brand-subtle}"
    textColor: "{colors.brand-strong}"
  panel-inverse:
    backgroundColor: "{colors.inverse}"
    textColor: "{colors.on-inverse}"
    rounded: "{rounded.xl}"
    padding: 24px
  ui-button:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.ui-label}"
    rounded: "{rounded.sm}"
    height: 32px
  ui-button-secondary:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.text}"
  ui-button-danger:
    backgroundColor: "{colors.danger-subtle}"
    textColor: "{colors.danger-text}"
  ui-input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.ui-label}"
    rounded: "{rounded.sm}"
    height: 32px
  ui-badge:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    height: 20px
  ui-dialog:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: 16px
---

# Senspick DESIGN.md

## Overview

Senspick은 "상황만 알려주면 취향에 맞는 선물을 골라주는" AI 가이드 **피키**가 안내하는 모바일 웹입니다. 타깃은 선물 고르기에 쓸 시간이 없는 2030이고, 화면은 **가볍고, 담백하고, 빠르게 결정되는** 느낌이어야 합니다.

- 흰 배경 위에 얇은 테두리와 큰 둥근 모서리로 구분하는 **플랫한** 스타일입니다. 장식 대신 칩·카드·한 줄 문장으로 말합니다.
- 색은 하나의 강조색(`brand` 파랑)과 따뜻한 중립색으로 제한합니다. 파랑은 "지금 누를 것"과 "선택됨"만 뜻합니다.
- 캐릭터 피키(연한 라벤더 블루 유령)는 안내 말풍선과 온보딩에서만 등장합니다. UI 요소에는 쓰지 않습니다.

**토큰 체계가 둘로 나뉘어 있습니다.** 앱 화면의 직접 만든 클래스(`.chip`, `.btn-primary`, `.card`)는 `brand`·`line`·`text` 계열을 쓰고, `components/ui`의 shadcn 컴포넌트(Button·Input·Card·Badge·Dialog)는 `primary`·`muted`·`border` 계열을 씁니다. 이 문서는 둘을 모두 기록합니다. 강조색은 `primary`와 `brand`가 같은 값(`#0066FF`)으로 맞춰져 있어 shadcn 버튼과 앱의 파란 CTA가 같은 색으로 보입니다. 다만 모서리·크기 기본값은 아직 다르니(Shapes 참고) 앱 화면에서는 `brand` 계열 클래스를 우선 씁니다.

## Colors

색 이름은 값이 아니라 **역할**로 부릅니다. 값은 `src/app/globals.css`(shadcn 변수)와 `tailwind.config.ts`(앱 색상)에서 가져왔습니다.

- **primary / on-primary:** 제품의 대표 강조색(`#0066FF`)과 그 위의 흰 글자색. shadcn `--primary` 변수에 연결돼 있어 `components/ui`의 Button·Badge 기본 variant가 이 색을 씁니다. 앱 화면 전용 토큰 `brand`와 같은 값입니다.
- **brand / on-brand:** `primary`와 같은 값(`#0066FF`)의 앱 화면용 이름. Senspick의 유일한 강조색입니다. 화면의 핵심 행동 버튼, 선택된 칩, 선택된 카드 테두리, 링크성 텍스트에 씁니다. 흰 글자 대비는 AA를 넘깁니다.
- **brand-strong:** `brand`보다 어두운 파랑(`brand-700`). 연한 `brand-subtle` 배경 위의 작은 글자(태그)에 씁니다. `brand` 그대로는 대비가 4.26:1이라 AA에 못 미칩니다.
- **brand-subtle:** `brand`의 연한 배경. "빠른 배송 가능" 같은 긍정 태그에 씁니다.
- **danger / danger-subtle:** 오류·파괴적 행동 전용(shadcn `destructive`). 추천 실패 안내처럼 "문제가 생겼다"는 신호가 아니면 쓰지 않습니다.
- **danger-text:** `danger-subtle`(연한 빨강 배경) 위에 올리는 글자색. `danger` 그대로 쓰면 대비가 AA에 못 미쳐서 더 어둡게 잡았습니다. shadcn `destructive` variant가 씁니다.
- **muted / on-muted:** shadcn의 보조 배경과 보조 글자색. secondary·ghost 버튼, 비활성 입력 배경에 쓰입니다.
- **background / surface:** 전체 배경은 항상 `background`(흰색). `surface`(연한 회색)는 카드 안의 말풍선·메시지 박스, 추천 결과 상단의 드롭다운 펼침 영역, 로딩 스켈레톤처럼 "흰 위에 살짝 가라앉은 영역"에만 씁니다.
- **border / line:** 구분선 색. 앱 화면의 카드·칩은 따뜻한 `line`, shadcn 컴포넌트는 중립 `border`를 씁니다.
- **text / text-secondary / text-muted / text-subtle:** 글자 위계 4단계. 본문 제목은 `text`, 태그 글자는 `text-secondary`, 보조 설명은 `text-muted`, 비활성·placeholder는 `text-subtle`입니다. `text-subtle`은 대비가 낮아 **의미 있는 정보 글자(안내 문구 포함)에는 쓰지 않습니다.**
- **disabled / on-disabled:** 비활성 버튼(`button-brand`, `button-brand-subtle`)의 배경과 글자색.
- **fill-neutral:** 태그 같은 회색 채움.
- **inverse / on-inverse:** 화면 하단의 어두운 비교 보드 패널과 "피키의 한 줄" 박스에 쓰는 반전 영역.

### shadcn 변수 대응표

`src/app/globals.css`의 shadcn 변수는 아래 DESIGN.md 토큰을 `var()`로 가리킵니다. 색을 바꿀 때는 이 문서의 토큰만 고치고 `npx @google/design.md export --format css-tailwind DESIGN.md`로 `globals.css`의 `@theme static` 블록을 갱신합니다.

| shadcn 변수 | DESIGN.md 토큰 |
|---|---|
| `--background`, `--card`, `--popover` | `background` |
| `--foreground`, `--card-foreground`, `--popover-foreground`, `--secondary-foreground`, `--accent-foreground` | `text` |
| `--primary` | `primary` |
| `--primary-foreground` | `on-primary` |
| `--secondary`, `--muted`, `--accent` | `muted` |
| `--muted-foreground` | `on-muted` |
| `--destructive` | `danger` |
| `--destructive-text` | `danger-text` |
| `--border`, `--input` | `border` |
| `--ring` | 대응 토큰 없음 (shadcn 기본값 유지) |

모서리(`rounded`)는 Tailwind 기본 `rounded-*`를 덮어쓰지 않도록 `--ds-radius-sm`~`--ds-radius-full` 변수로만 제공합니다.

## Typography

글꼴은 **Pretendard**를 지정했지만 웹폰트를 번들하지 않았습니다. 설치돼 있지 않으면 `-apple-system, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif` 순으로 대체됩니다(`tailwind.config.ts`). 한글 가독성을 위해 라틴 전용 글꼴(Geist 등)은 쓰지 않습니다.

- **title (28px / 800):** 모든 페이지의 큰 제목은 `.title` 클래스 하나로 통일합니다. 메인의 "어떤 선물을 찾고 있나요?"는 한 줄에 들어가도록 자간을 더 좁힙니다.
- **heading / subheading (20px, 18px / 800):** 상단 내비게이션 제목, 메인의 그룹 제목(상황·관계·성별·예산).
- **body-lg / body-md / body-sm:** 설명 18px, 카드 안 문장 16px, 면책 같은 작은 안내 13px.
- **caption (12px / 700):** 상품 카드·비교 보드의 뱃지 태그(빠른 배송 가능, 구매처 N곳 등) 글자.
- **label-lg / label-md / label-sm:** 버튼 16px, 칩·태그 14px. 굵기로 위계를 만들고 크기는 최소로 늘립니다.
- **ui-label (14px / 500):** shadcn 컴포넌트(Button·Input)의 기본 글자 크기.

## Layout

모바일 우선이며 앱 본문은 **최대 430px**(`app-width`) 가운데 정렬입니다. 데스크톱에서도 같은 폭으로 보여줍니다.

- 좌우 여백은 20px(`page-margin`)이 기본이고, 온보딩·메인처럼 여유 있는 화면은 24px(`xl`)을 씁니다.
- 카드 사이는 12px(`md`), 카드 안쪽 여백은 16px(`lg`), 섹션 사이는 36px(`section`)입니다.
- 핵심 행동은 **화면 하단 고정 영역**에 둡니다. 하단 영역은 흰색에서 투명으로 번지는 그라데이션 위에 올려 스크롤 내용이 비치지 않게 합니다.
- 칩은 줄바꿈되는 flex로 나열하고, 선택은 한 그룹에서 하나만 가능합니다(예외: 추천 카드 담기는 최대 4개, 취향 힌트 칩은 여러 개).

## Elevation & Depth

깊이는 그림자가 아니라 **1px 테두리와 배경 대비**로 만듭니다. 카드·칩·입력창은 흰 배경에 `line` 테두리를 두르고, 가라앉은 영역은 `surface`나 `fill-neutral`로 표현합니다. 그림자는 데스크톱에서 앱 본문 영역이 떠 보이게 하는 `shadow-xl` 하나와, 다이얼로그가 쓰는 오버레이로 한정합니다. 선택 상태는 테두리를 2px `brand`로 바꿔서 표현합니다.

## Shapes

둥근 모서리가 Senspick의 인상을 만듭니다.

- **full (9999px):** 버튼, 칩, 입력창 등 누르거나 입력하는 요소.
- **xl (20px):** 앱 화면의 카드, 채팅 말풍선(피키·사용자), 비교 보드 패널.
- **lg (12px):** 상품 이미지 타일, 카드 안의 회색 박스.
- **sm (8px):** 태그(빠른 배송 가능, 구매처 N곳).
- **md (12px):** shadcn Card·Dialog의 기본 모서리.

shadcn 컴포넌트의 기본 모서리(8~12px)는 앱 화면의 `full`·`xl`과 다릅니다. 앱 화면에 넣을 때는 `className`으로 맞춥니다(Do's and Don'ts 참고).

## Motion

움직임은 새 내용이 도착했다는 것을 알리는 데만 씁니다.

- **duration:** `--motion-duration` 700ms
- **easing:** `--motion-ease` cubic-bezier(0.4, 0, 0.2, 1)
- **stagger:** `--motion-stagger` 150ms. 목록의 항목이 차례로 나타나는 간격입니다.
- **card-enter (`.card-enter`):** 추천 결과의 상품 카드가 카드 높이만큼(100%) 아래에서 올라오며 나타납니다. 사용자가 "동작 줄이기"를 켜면 움직이지 않습니다.

값은 `src/app/globals.css`의 `:root`에 있습니다. 내보내기 대상이 아니라서 직접 맞춰 고칩니다.

## Components

앱 화면용 직접 만든 클래스와 shadcn 컴포넌트를 구분해서 정의했습니다.

- **button-brand (`.btn-primary`):** 화면의 핵심 행동. `brand` 채움, 흰 글자, `full` 모서리. 비활성(`button-brand-disabled`)은 `disabled` 배경에 `on-disabled` 글자를 씁니다. 비활성일 때는 버튼 문구로 이유를 알려줍니다("상황, 관계, 성별, 예산을 골라주세요").
- **button-outline (`.btn-outline`):** 보조 행동(다시 시도, 메시지 복사). 흰 배경에 `brand` 테두리와 글자.
- **button-toggle (`.btn-toggle`):** 두 개 이상 중 하나를 고르는 버튼(예: 피드백의 "도움됐어요/아쉬워요"). 선택 전에는 흰 배경에 `line` 회색 테두리, 선택하면 `brand` 채움(`button-toggle-selected`)으로 바뀝니다. 두 상태의 테두리 두께·패딩·아이콘 간격이 같아서 눌러도 내용 위치가 변하지 않습니다.
- **button-brand-subtle (`.btn-subtle`):** `button-brand`보다 한 단계 약한 행동. `brand-subtle` 배경에 `brand-strong` 글자, `full` 모서리. 의견 보내기처럼 주 행동 아래에서 따라오는 제출 버튼에 씁니다. 비활성은 `button-brand`와 같습니다.
- **chip / chip-selected:** 단일 선택 입력. 선택되면 `brand` 채움으로 바뀝니다. 작은 변형(`chip-sm`)은 화면 상단 요약 바와 드롭다운에 씁니다. 선택 색은 위계로 나눕니다: 핵심 선택은 `chip-selected`(brand), 한 단계 약한 선택(예: 피드백의 "도움됐어요/아쉬워요")은 `chip-selected-secondary`(brand-subtle), 가장 약한 하위 선택은 `chip-selected-neutral`(fill-neutral, 회색), 버튼 아래의 하위 칩(예: 아쉬운 이유)은 `chip-selected-secondary`에 `chip-sm` 크기를 씁니다. 입력 힌트 칩(메인의 "먹을 걸로" 등)은 `chip-selected-secondary`를 쓰고, 여러 개를 고를 수 있으며 다시 누르면 취소됩니다. 힌트 칩의 글자만 `ui-label`(14px / 500)입니다.
- **card:** 흰 배경, `line` 테두리, `xl` 모서리. 선택되면 2px `brand` 테두리와 우측 상단의 작은 체크 배지(28px 원, 15px 체크)가 붙습니다.
- **tag / tag-brand:** 카드 안의 짧은 속성 표시. 중립은 `fill-neutral`, 긍정·강조는 `brand-subtle`.
- **panel-inverse:** 화면 하단의 어두운 비교 보드 요약, "피키의 한 줄". 그 안의 행동 버튼은 `button-brand`를 씁니다.
- **ui-button / ui-button-secondary / ui-button-danger:** `components/ui/button.tsx`의 `default`·`secondary`·`destructive` variant. 높이 32px의 작은 기본값입니다. `outline`·`ghost`·`link` variant와 `xs`~`lg`, `icon-*` 크기도 있습니다.
- **ui-input:** `components/ui/input.tsx`. 오류는 `aria-invalid`로 표시하면 `danger` 테두리와 링이 나옵니다.
- **ui-badge:** `components/ui/badge.tsx`. variant는 default·secondary·outline·destructive·ghost·link.
- **ui-dialog:** `components/ui/dialog.tsx`. Base UI 기반이라 Trigger·Close는 `asChild`가 아니라 `render` prop으로 버튼을 넘깁니다(`<DialogTrigger render={<Button />}>`).

모든 컴포넌트의 variant·상태는 `/design-system` 페이지에서 한 화면으로 확인할 수 있습니다.

## Do's and Don'ts

- **Do** 하단 고정 CTA(`button-brand`)는 한 화면에 하나만 둡니다. 보조 행동은 `button-outline`이나 `ghost`로 낮춥니다. (목록 카드 안에서 반복되는 "A로 선택", "구매하기"는 카드마다 하나씩만 허용합니다.)
- **Do** 모든 페이지의 큰 제목은 `.title`(28px)로 통일합니다. 화면마다 제목 크기를 따로 정하지 않습니다.
- **Don't** 컴포넌트에 hex나 임의 색을 직접 쓰지 않습니다. `primary`·`brand`·`danger`·`muted`처럼 역할 토큰(Tailwind 클래스)만 씁니다.
- **Don't** `danger`를 장식이나 강조에 쓰지 않습니다. 오류와 파괴적 행동에만 씁니다. 선택됨·강조는 항상 `brand`입니다.
- **Don't** shadcn 컴포넌트를 앱 화면에 기본 모서리(8~12px) 그대로 넣지 않습니다. 같은 화면 안에서 `full`·`xl` 모서리와 섞이지 않도록 `rounded-full` 등으로 맞춥니다.
