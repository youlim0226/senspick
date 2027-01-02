---
version: alpha
name: Senspick
description: 2030을 위한 AI 선물 컨시어지 "피키"의 모바일 웹 디자인 시스템
colors:
  # 프리미티브: 값만 담는다. 화면 코드에서 직접 쓰지 않는다
  base-white: "#FFFFFF"
  gray-5: "#F5F5F5"
  gray-20: "#DBDBDB"
  gray-50: "#777777"
  gray-70: "#3F3F46"
  gray-90: "#16161A"
  warm-gray-5: "#EDEBE5"
  warm-gray-10: "#E6E3DC"
  warm-gray-20: "#C9C6BE"
  warm-gray-50: "#76746E"
  blue-5: "#EAF1FF"
  blue-40: "#3D8BFF"
  blue-50: "#0066FF"
  blue-60: "#0052CC"
  red-5: "#FDE6E7"
  red-50: "#E7000B"
  red-60: "#C10007"
  # 시멘틱: 쓰임새-색군-강도
  text-neutral-primary: "{colors.gray-90}"
  text-neutral-secondary: "{colors.gray-70}"
  text-neutral-tertiary: "{colors.warm-gray-50}"
  text-neutral-disabled: "{colors.gray-50}"
  text-neutral-inverse: "{colors.base-white}"
  text-neutral-inverse-secondary: "{colors.warm-gray-20}"
  text-brand-primary: "{colors.blue-50}"
  text-brand-strong: "{colors.blue-60}"
  text-brand-inverse: "{colors.blue-40}"
  text-danger-primary: "{colors.red-60}"
  icon-neutral-primary: "{colors.gray-90}"
  icon-neutral-subtle: "{colors.warm-gray-20}"
  icon-neutral-disabled: "{colors.gray-50}"
  icon-neutral-inverse: "{colors.base-white}"
  icon-brand-primary: "{colors.blue-50}"
  icon-brand-strong: "{colors.blue-60}"
  fg-brand-primary: "{colors.blue-50}"
  fg-brand-secondary: "{colors.blue-5}"
  fg-neutral-primary: "{colors.base-white}"
  fg-neutral-secondary: "{colors.warm-gray-5}"
  fg-neutral-subtle: "{colors.warm-gray-20}"
  fg-neutral-disabled: "{colors.gray-20}"
  fg-neutral-inverse: "{colors.gray-90}"
  fg-danger-secondary: "{colors.red-5}"
  bg-neutral-primary: "{colors.base-white}"
  bg-neutral-secondary: "{colors.gray-5}"
  border-neutral-primary: "{colors.warm-gray-10}"
  border-brand-primary: "{colors.blue-50}"
  border-danger-primary: "{colors.red-50}"
  # 컴포넌트: 컴포넌트-변형-쓰임새-상태
  button-primary-fg-default: "{colors.fg-brand-primary}"
  button-primary-text-default: "{colors.text-neutral-inverse}"
  button-primary-icon-default: "{colors.icon-neutral-inverse}"
  button-primary-fg-disabled: "{colors.fg-neutral-disabled}"
  button-primary-text-disabled: "{colors.text-neutral-disabled}"
  button-primary-icon-disabled: "{colors.icon-neutral-disabled}"
  button-secondary-fg-default: "{colors.fg-brand-secondary}"
  button-secondary-text-default: "{colors.text-brand-strong}"
  button-secondary-icon-default: "{colors.icon-brand-strong}"
  button-secondary-fg-disabled: "{colors.fg-neutral-disabled}"
  button-secondary-text-disabled: "{colors.text-neutral-disabled}"
  button-secondary-icon-disabled: "{colors.icon-neutral-disabled}"
  button-outline-fg-default: "{colors.fg-neutral-primary}"
  button-outline-border-default: "{colors.border-brand-primary}"
  button-outline-text-default: "{colors.text-brand-primary}"
  button-outline-icon-default: "{colors.icon-brand-primary}"
  button-toggle-fg-default: "{colors.fg-neutral-primary}"
  button-toggle-border-default: "{colors.border-neutral-primary}"
  button-toggle-text-default: "{colors.text-neutral-primary}"
  button-toggle-icon-default: "{colors.icon-neutral-primary}"
  button-toggle-fg-selected: "{colors.fg-brand-primary}"
  button-toggle-border-selected: "{colors.border-brand-primary}"
  button-toggle-text-selected: "{colors.text-neutral-inverse}"
  button-toggle-icon-selected: "{colors.icon-neutral-inverse}"
  chip-fg-default: "{colors.fg-neutral-primary}"
  chip-border-default: "{colors.border-neutral-primary}"
  chip-text-default: "{colors.text-neutral-primary}"
  chip-primary-fg-selected: "{colors.fg-brand-primary}"
  chip-primary-text-selected: "{colors.text-neutral-inverse}"
  chip-secondary-fg-selected: "{colors.fg-brand-secondary}"
  chip-secondary-text-selected: "{colors.text-brand-strong}"
  chip-neutral-fg-selected: "{colors.fg-neutral-secondary}"
  chip-neutral-text-selected: "{colors.text-neutral-secondary}"
  card-fg-default: "{colors.fg-neutral-primary}"
  card-border-default: "{colors.border-neutral-primary}"
  card-border-selected: "{colors.border-brand-primary}"
  card-text-default: "{colors.text-neutral-primary}"
  tag-neutral-fg-default: "{colors.fg-neutral-secondary}"
  tag-neutral-text-default: "{colors.text-neutral-secondary}"
  tag-brand-fg-default: "{colors.fg-brand-secondary}"
  tag-brand-text-default: "{colors.text-brand-strong}"
  panel-inverse-fg-default: "{colors.fg-neutral-inverse}"
  panel-inverse-text-default: "{colors.text-neutral-inverse}"
  ui-button-primary-fg-default: "{colors.fg-brand-primary}"
  ui-button-primary-text-default: "{colors.text-neutral-inverse}"
  ui-button-primary-icon-default: "{colors.icon-neutral-inverse}"
  ui-button-neutral-fg-default: "{colors.bg-neutral-secondary}"
  ui-button-neutral-text-default: "{colors.text-neutral-primary}"
  ui-button-neutral-icon-default: "{colors.icon-neutral-primary}"
  ui-button-danger-fg-default: "{colors.fg-danger-secondary}"
  ui-button-danger-text-default: "{colors.text-danger-primary}"
  ui-input-fg-default: "{colors.fg-neutral-primary}"
  ui-input-border-default: "{colors.border-neutral-primary}"
  ui-input-border-invalid: "{colors.border-danger-primary}"
  ui-input-text-default: "{colors.text-neutral-primary}"
  ui-badge-primary-fg-default: "{colors.fg-brand-primary}"
  ui-badge-primary-text-default: "{colors.text-neutral-inverse}"
  ui-dialog-fg-default: "{colors.fg-neutral-primary}"
  ui-dialog-text-default: "{colors.text-neutral-primary}"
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
  body-large:
    fontFamily: Pretendard
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  body-medium:
    fontFamily: Pretendard
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.4
  body-small:
    fontFamily: Pretendard
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
  caption:
    fontFamily: Pretendard
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.4
  label-large:
    fontFamily: Pretendard
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.2
  label-medium:
    fontFamily: Pretendard
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.2
  label-small:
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
  radius-8: 8px
  radius-12: 12px
  radius-20: 20px
  radius-full: 9999px
  radius-small: "{rounded.radius-8}"
  radius-medium: "{rounded.radius-12}"
  radius-large: "{rounded.radius-20}"
  button-radius: "{rounded.radius-full}"
  chip-radius: "{rounded.radius-full}"
  card-radius: "{rounded.radius-large}"
  tag-radius: "{rounded.radius-small}"
  panel-radius: "{rounded.radius-large}"
  ui-button-radius: "{rounded.radius-small}"
  ui-input-radius: "{rounded.radius-small}"
  ui-badge-radius: "{rounded.radius-full}"
  ui-dialog-radius: "{rounded.radius-medium}"
spacing:
  size-4: 4px
  size-8: 8px
  size-12: 12px
  size-16: 16px
  size-20: 20px
  size-24: 24px
  size-36: 36px
  space-xsmall: "{spacing.size-4}"
  space-small: "{spacing.size-8}"
  space-medium: "{spacing.size-12}"
  space-large: "{spacing.size-16}"
  space-xlarge: "{spacing.size-24}"
  space-page: "{spacing.size-20}"
  space-section: "{spacing.size-36}"
  button-padding-x: "{spacing.space-xlarge}"
  button-primary-padding-y: "{spacing.space-large}"
  button-secondary-padding-y: "{spacing.space-medium}"
  button-outline-padding-y: "{spacing.space-medium}"
  button-toggle-padding-y: "{spacing.space-medium}"
  app-width: 430px
  compare-card-width-max-mobile: 195px
  compare-card-width-max-tablet: 216px
  compare-card-width-max-desktop: 256px
  compare-card-image-mobile: 72px
  compare-card-image-tablet: 96px
  compare-card-image-desktop: 120px
  compare-card-padding-mobile: "{spacing.space-large}"
  compare-card-padding-tablet: "{spacing.space-large}"
  compare-card-padding-desktop: "{spacing.size-20}"
  compare-board-gap-mobile: "{spacing.space-small}"
  compare-board-gap-tablet: "{spacing.space-medium}"
  compare-board-gap-desktop: "{spacing.space-large}"
  compare-board-padding-mobile: "{spacing.space-large}"
  compare-board-padding-tablet: "{spacing.space-xlarge}"
  compare-board-padding-desktop: "{spacing.space-xlarge}"
components:
  button-primary:
    backgroundColor: "{colors.button-primary-fg-default}"
    textColor: "{colors.button-primary-text-default}"
    typography: "{typography.label-large}"
    rounded: "{rounded.button-radius}"
    padding: 16px 24px
  button-primary-disabled:
    backgroundColor: "{colors.button-primary-fg-disabled}"
    textColor: "{colors.button-primary-text-disabled}"
  button-secondary:
    backgroundColor: "{colors.button-secondary-fg-default}"
    textColor: "{colors.button-secondary-text-default}"
    typography: "{typography.label-medium}"
    rounded: "{rounded.button-radius}"
    padding: 12px 24px
  button-secondary-disabled:
    backgroundColor: "{colors.button-secondary-fg-disabled}"
    textColor: "{colors.button-secondary-text-disabled}"
  button-outline:
    backgroundColor: "{colors.button-outline-fg-default}"
    textColor: "{colors.button-outline-text-default}"
    typography: "{typography.label-large}"
    rounded: "{rounded.button-radius}"
    padding: 12px 24px
  button-toggle:
    backgroundColor: "{colors.button-toggle-fg-default}"
    textColor: "{colors.button-toggle-text-default}"
    typography: "{typography.label-medium}"
    rounded: "{rounded.button-radius}"
    padding: 12px 24px
  button-toggle-selected:
    backgroundColor: "{colors.button-toggle-fg-selected}"
    textColor: "{colors.button-toggle-text-selected}"
  chip:
    backgroundColor: "{colors.chip-fg-default}"
    textColor: "{colors.chip-text-default}"
    typography: "{typography.label-small}"
    rounded: "{rounded.chip-radius}"
    padding: 8px 16px
  chip-primary-selected:
    backgroundColor: "{colors.chip-primary-fg-selected}"
    textColor: "{colors.chip-primary-text-selected}"
  chip-secondary-selected:
    backgroundColor: "{colors.chip-secondary-fg-selected}"
    textColor: "{colors.chip-secondary-text-selected}"
  chip-neutral-selected:
    backgroundColor: "{colors.chip-neutral-fg-selected}"
    textColor: "{colors.chip-neutral-text-selected}"
  card:
    backgroundColor: "{colors.card-fg-default}"
    textColor: "{colors.card-text-default}"
    rounded: "{rounded.card-radius}"
    padding: 16px
  tag-neutral:
    backgroundColor: "{colors.tag-neutral-fg-default}"
    textColor: "{colors.tag-neutral-text-default}"
    typography: "{typography.caption}"
    rounded: "{rounded.tag-radius}"
    padding: 4px 10px
  tag-brand:
    backgroundColor: "{colors.tag-brand-fg-default}"
    textColor: "{colors.tag-brand-text-default}"
  panel-inverse:
    backgroundColor: "{colors.panel-inverse-fg-default}"
    textColor: "{colors.panel-inverse-text-default}"
    rounded: "{rounded.panel-radius}"
    padding: 16px
  ui-button-primary:
    backgroundColor: "{colors.ui-button-primary-fg-default}"
    textColor: "{colors.ui-button-primary-text-default}"
    typography: "{typography.ui-label}"
    rounded: "{rounded.ui-button-radius}"
    height: 32px
  ui-button-neutral:
    backgroundColor: "{colors.ui-button-neutral-fg-default}"
    textColor: "{colors.ui-button-neutral-text-default}"
  ui-button-danger:
    backgroundColor: "{colors.ui-button-danger-fg-default}"
    textColor: "{colors.ui-button-danger-text-default}"
  ui-input:
    backgroundColor: "{colors.ui-input-fg-default}"
    textColor: "{colors.ui-input-text-default}"
    typography: "{typography.ui-label}"
    rounded: "{rounded.ui-input-radius}"
    height: 32px
  ui-badge-primary:
    backgroundColor: "{colors.ui-badge-primary-fg-default}"
    textColor: "{colors.ui-badge-primary-text-default}"
    rounded: "{rounded.ui-badge-radius}"
    height: 20px
  ui-dialog:
    backgroundColor: "{colors.ui-dialog-fg-default}"
    textColor: "{colors.ui-dialog-text-default}"
    rounded: "{rounded.ui-dialog-radius}"
    padding: 16px
---

# Senspick DESIGN.md

## Overview

Senspick은 "상황만 알려주면 취향에 맞는 선물을 골라주는" AI 가이드 **피키**가 안내하는 모바일 웹입니다. 타깃은 선물 고르기에 쓸 시간이 없는 2030이고, 화면은 **가볍고, 담백하고, 빠르게 결정되는** 느낌이어야 합니다.

- 흰 배경 위에 얇은 테두리와 큰 둥근 모서리로 구분하는 **플랫한** 스타일입니다. 장식 대신 칩·카드·한 줄 문장으로 말합니다.
- 색은 하나의 강조색(파랑)과 따뜻한 중립색으로 제한합니다. 파랑은 "지금 누를 것"과 "선택됨"만 뜻합니다.
- 캐릭터 피키(연한 라벤더 블루 유령)는 안내 말풍선과 온보딩에서만 등장합니다. UI 요소에는 쓰지 않습니다.

**토큰은 세 단계입니다.** 프리미티브가 값을 담고, 시멘틱이 쓰임새를 붙이고, 컴포넌트가 시멘틱을 가리킵니다. 화면 코드에서는 시멘틱과 컴포넌트 토큰만 씁니다.

| 단계 | 구조 | 예시 |
|---|---|---|
| 프리미티브 | `색-단계`, `size-값`, `radius-값` | `blue-50`, `size-8`, `radius-8` |
| 시멘틱 | `쓰임새-색군-강도` | `text-neutral-primary` |
| 컴포넌트 | `컴포넌트-변형-쓰임새-상태` | `button-primary-fg-default` |

- **쓰임새:** `text` 글자, `icon` 아이콘, `fg` 버튼·칩·카드 같은 요소의 채움색, `bg` 화면과 영역의 배경, `border` 테두리. shadcn의 `foreground`는 글자색이라 여기의 `fg`와 뜻이 다릅니다.
- **색군:** `neutral` 회색과 흑백, `brand` 파랑, `danger` 빨강.
- **상태:** `default`, `selected`, `disabled`, `invalid`. 모서리처럼 상태가 없는 값에는 붙이지 않습니다.

예를 들어 파란 버튼의 채움색은 `blue-50` → `fg-brand-primary` → `button-primary-fg-default`로 이어집니다.

## Colors

색 이름은 값이 아니라 **역할**로 부릅니다.

- **fg-brand-primary:** Senspick의 유일한 강조색(`#0066FF`). 핵심 행동 버튼과 선택된 칩에 씁니다. 그 위의 글자는 `text-neutral-inverse`, 아이콘은 `icon-neutral-inverse`입니다.
- **fg-brand-secondary:** 연한 파랑. 한 단계 약한 버튼과 긍정 태그에 씁니다. 그 위의 글자는 `text-brand-strong`입니다. `text-brand-primary`는 대비가 4.26:1이라 AA에 못 미칩니다.
- **text-brand-primary / text-brand-strong / text-brand-inverse:** 파란 글자 3종. 흰 배경에는 `primary`, 연파랑 배경과 작은 글자에는 `strong`, 어두운 배경에는 `inverse`를 씁니다.
- **text-neutral-primary / secondary / tertiary:** 글자 위계 3단계. 본문과 제목, 태그 글자, 보조 설명과 입력창 안내 문구 순서입니다.
- **text-neutral-inverse / text-neutral-inverse-secondary:** 파랑이나 어두운 배경 위의 글자와 그 보조 글자입니다.
- **fg-neutral-primary / secondary / subtle:** 흰 버튼·칩·카드, 회색 태그, 진행 표시 점에 씁니다.
- **fg-neutral-inverse:** 어두운 비교 바, 토스트, 내 말풍선에 씁니다.
- **fg-neutral-disabled / text-neutral-disabled / icon-neutral-disabled:** 비활성 버튼 전용입니다.
- **icon-neutral-subtle:** 선택 전 체크 표시에 씁니다. 대비가 낮아 글자에는 쓰지 않습니다.
- **bg-neutral-primary / bg-neutral-secondary:** 화면 배경은 항상 `primary`(흰색)입니다. `secondary`(연한 회색)는 드롭다운 펼침 영역, 로딩 스켈레톤처럼 "흰 위에 살짝 가라앉은 영역"에만 씁니다.
- **border-neutral-primary / border-brand-primary:** 기본 테두리와 선택·입력 중 테두리입니다.
- **border-danger-primary / text-danger-primary / fg-danger-secondary:** 오류와 파괴적 행동 전용입니다. 문제가 생겼다는 신호가 아니면 쓰지 않습니다.

### 코드에서 쓰는 이름

| 토큰 | Tailwind 클래스 또는 변수 |
|---|---|
| `text-neutral-primary` | `text-neutral-primary` |
| `border-brand-primary` | `border-brand-primary` |
| `bg-neutral-secondary` | `bg-neutral-secondary` |
| `fg-brand-primary` | `bg-fg-brand-primary` |
| `icon-neutral-subtle` | `text-icon-neutral-subtle` |
| `button-primary-fg-default` | `bg-button-primary-fg-default` |
| `radius-large`, `space-small`, `button-radius` | `var(--ds-radius-large)`, `var(--ds-space-small)`, `var(--ds-button-radius)` |
| `blue-50` (프리미티브) | `--ds-blue-50`. 화면 코드에서는 쓰지 않습니다 |

### shadcn 변수 대응표

`src/app/globals.css`의 shadcn 변수는 라이브러리가 정한 이름을 그대로 두고, 아래 토큰을 `var()`로 가리킵니다. 그래서 `ui-*` 컴포넌트 토큰은 `components/ui`에 직접 연결돼 있지 않고, 같은 시멘틱을 가리키는 기준표 역할을 합니다.

| shadcn 변수 | DESIGN.md 토큰 |
|---|---|
| `--background`, `--card`, `--popover` | `bg-neutral-primary` |
| `--foreground`, `--card-foreground`, `--popover-foreground`, `--secondary-foreground`, `--accent-foreground` | `text-neutral-primary` |
| `--primary` | `fg-brand-primary` |
| `--primary-foreground` | `text-neutral-inverse` |
| `--secondary`, `--muted`, `--accent` | `bg-neutral-secondary` |
| `--muted-foreground` | `text-neutral-tertiary` |
| `--destructive` | `border-danger-primary` |
| `--destructive-text` | `text-danger-primary` |
| `--border`, `--input` | `border-neutral-primary` |
| `--ring` | 대응 토큰 없음 (shadcn 기본값 유지) |

## Typography

글꼴은 **Pretendard**를 지정했지만 웹폰트를 번들하지 않았습니다. 설치돼 있지 않으면 `-apple-system, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif` 순으로 대체됩니다(`tailwind.config.ts`). 한글 가독성을 위해 라틴 전용 글꼴(Geist 등)은 쓰지 않습니다.

- **title (28px / 800):** 모든 페이지의 큰 제목은 `.title` 클래스 하나로 통일합니다. 메인의 "어떤 선물을 찾고 있나요?"는 한 줄에 들어가도록 자간을 더 좁힙니다.
- **heading / subheading (20px, 18px / 800):** 상단 내비게이션 제목, 메인의 그룹 제목(상황·관계·성별·예산).
- **body-large / body-medium / body-small:** 설명 18px, 카드 안 문장 16px, 면책 같은 작은 안내 13px.
- **caption (12px / 700):** 상품 카드·비교 보드의 뱃지 태그(빠른 배송 가능, 구매처 N곳 등) 글자.
- **label-large / label-medium / label-small:** 버튼 16px, 칩·태그 14px. 굵기로 위계를 만들고 크기는 최소로 늘립니다.
- **ui-label (14px / 500):** shadcn 컴포넌트(Button·Input)의 기본 글자 크기.

## Layout

모바일 우선이며 앱 본문은 **최대 430px**(`app-width`) 가운데 정렬입니다. 데스크톱에서도 같은 폭으로 보여줍니다. 비교 보드만 예외로, 담은 상품 수에 맞춰 넓어집니다(아래 참고).

- 좌우 여백은 20px(`space-page`)이 기본이고, 온보딩·메인처럼 여유 있는 화면은 24px(`space-xlarge`)을 씁니다.
- 카드 사이는 12px(`space-medium`), 카드 안쪽 여백은 16px(`space-large`), 섹션 사이는 36px(`space-section`)입니다.
- 핵심 행동은 **화면 하단 고정 영역**에 둡니다. 하단 영역은 흰색에서 투명으로 번지는 그라데이션 위에 올려 스크롤 내용이 비치지 않게 합니다.
- 칩은 줄바꿈되는 flex로 나열하고, 선택은 한 그룹에서 하나만 가능합니다(예외: 추천 카드 담기는 최대 4개, 취향 힌트 칩은 여러 개).

### 비교 보드의 기기별 크기

상품을 나란히 놓고 봐야 하는 비교 보드만 화면이 넓을 때 더 넓게 씁니다. 컴포넌트는 기기 이름이 없는 변수(`--ds-compare-card-width-max` 등) 하나만 쓰고, 그 값이 화면 너비에 따라 기기별 토큰으로 바뀝니다.

| 토큰 | mobile 767 이하 | tablet 768~1279 | desktop 1280 이상 | 이유 |
|---|---|---|---|---|
| `compare-card-width-max` | 195px | 216px | 256px | 넓은 화면에서 상품명과 비교 문구가 덜 끊기게 |
| `compare-card-image` | 72px | 96px | 120px | 카드가 커진 만큼 상품이 잘 보이게 |
| `compare-card-padding` | 16px | 16px | 20px | 커진 카드의 내용이 가장자리에 붙지 않게 |
| `compare-board-gap` | 8px | 12px | 16px | 카드끼리 구분되게 |
| `compare-board-padding` | 16px | 24px | 24px | 넓어진 본문의 좌우 여백 |

- **열 수:** 2개는 항상 2열입니다. 3개는 768px부터 3열, 4개는 1024px부터 4열로 한 줄에 놓고, 그보다 좁으면 2열입니다.
- **본문 폭:** `카드 폭 × 열 수 + 카드 간격 + 좌우 여백`입니다. 휴대폰에서는 정확히 430px(`app-width`)이 됩니다.
- **하단 고정 영역:** "피키의 한 줄"과 버튼은 어느 기기에서나 `app-width` 폭으로 가운데에 둡니다. 앞 화면과 버튼 위치가 이어지게 하기 위해서입니다.

## Elevation & Depth

깊이는 그림자가 아니라 **1px 테두리와 배경 대비**로 만듭니다. 카드·칩·입력창은 흰 배경에 `border-neutral-primary` 테두리를 두르고, 가라앉은 영역은 `bg-neutral-secondary`나 `fg-neutral-secondary`로 표현합니다. 그림자는 데스크톱에서 앱 본문 영역이 떠 보이게 하는 `shadow-xl` 하나와, 다이얼로그가 쓰는 오버레이로 한정합니다. 선택 상태는 테두리를 2px `border-brand-primary`로 바꿔서 표현합니다.

## Shapes

둥근 모서리가 Senspick의 인상을 만듭니다.

- **radius-full (9999px):** 버튼, 칩, 입력창 등 누르거나 입력하는 요소.
- **radius-large (20px):** 앱 화면의 카드, 채팅 말풍선(피키·사용자), 비교 보드 패널.
- **radius-medium (12px):** 상품 이미지 타일, 카드 안의 회색 박스, shadcn Card·Dialog의 기본 모서리.
- **radius-small (8px):** 태그(빠른 배송 가능, 구매처 N곳).

shadcn 컴포넌트의 기본 모서리(8~12px)는 앱 화면의 `radius-full`·`radius-large`와 다릅니다. 앱 화면에 넣을 때는 `className`으로 맞춥니다(Do's and Don'ts 참고).

## Motion

움직임은 새 내용이 도착했다는 것과, 담기·선택처럼 누른 결과를 알리는 데만 씁니다.

- **duration:** `--motion-duration` 700ms
- **easing:** `--motion-ease` cubic-bezier(0.4, 0, 0.2, 1)
- **stagger:** `--motion-stagger` 150ms. 목록의 항목이 차례로 나타나는 간격입니다.
- **짧은 움직임:** 사라지기 `--motion-leave` 150ms, 작은 반응 `--motion-short` 200ms, 문장 떠오르기 `--motion-medium` 300ms.
- **문구 바꾸기 (`SwapText`):** 이전 문구가 사라진 뒤 새 문구가 나타납니다. 로딩 문구는 제자리에서(`fade`), "피키의 한 줄"은 8px 아래에서 떠오릅니다(`rise`). 피키가 고른 카드는 문장이 나온 뒤에 체크합니다.
- **check-pop (`.check-pop`):** 카드를 고르면 체크 배지가 1.25배로 커졌다 돌아옵니다.
- **숫자 굴리기 (`RollingNumber`):** 비교 보드에 담은 개수가 커지면 위로, 작아지면 아래로 굴러갑니다.
- **card-enter (`.card-enter`):** 추천 결과의 상품 카드가 카드 높이만큼(100%) 아래에서 올라오며 나타납니다. 사용자가 "동작 줄이기"를 켜면 움직이지 않습니다.
- **본문 폭 바꾸기 (`.app-shell`):** 비교 보드에 들어가거나 나올 때 본문 폭이 `--motion-medium` 동안 부드럽게 바뀝니다. "동작 줄이기"를 켜면 바로 바뀝니다.

피키는 안내하는 캐릭터라서 예외로, 선물을 찾는 동안, "피키의 한 줄", 온보딩 첫 화면에서는 계속 움직입니다. `Ghost`의 `motion`으로 넣고, 역시 "동작 줄이기"를 켜면 움직이지 않습니다.

- **search (`.ghost-search`):** 찾는 동안 4px 높이로 둥둥 뜨며(`--motion-float` 3000ms) 얼굴이 좌우로 움직입니다(`--motion-look` 3200ms).
- **hop (`.ghost-hop`):** 추천 결과가 나오면 표정은 그대로 두고 한 번만 천천히 폴짝 뜁니다. 높이 10px, `--motion-hop` 900ms.
- **blink (`.ghost-blink`):** "피키의 한 줄"이 나온 뒤에도 search처럼 4px 높이로 둥둥 뜨며, `--motion-blink` 4500ms에 한 번 눈을 깜빡입니다.
- **float (`.ghost-float`):** 온보딩 첫 화면에서 제자리에 8px 높이로 둥둥 떠 있습니다(`--motion-float` 3000ms).

값은 `src/app/globals.css`의 `:root`에 있습니다. 내보내기 대상이 아니라서 직접 맞춰 고칩니다.

## Components

앱 화면용 직접 만든 클래스와 shadcn 컴포넌트를 구분해서 정의했습니다.

- **button-primary (`.btn-primary`):** 화면의 핵심 행동. 파란 채움, 흰 글자, 위아래 여백 16px. 비활성(`button-primary-disabled`)은 회색 채움에 `text-neutral-disabled` 글자를 씁니다. 비활성일 때는 버튼 문구로 이유를 알려줍니다("상황, 관계, 성별, 예산을 골라주세요").
- **button-outline (`.btn-outline`):** 보조 행동(다시 시도, 메시지 복사). 흰 배경에 파란 테두리와 글자, 위아래 여백 12px.
- **button-toggle (`.btn-toggle`):** 두 개 이상 중 하나를 고르는 버튼(예: 피드백의 "도움됐어요/아쉬워요"). 선택 전에는 흰 배경에 회색 테두리, 선택하면 파란 채움(`button-toggle-selected`)으로 바뀝니다. 두 상태의 테두리 두께·패딩·아이콘 간격이 같아서 눌러도 내용 위치가 변하지 않습니다.
- **button-secondary (`.btn-subtle`):** `button-primary`보다 한 단계 약한 행동. 연파랑 채움에 진한 파랑 글자, 위아래 여백 12px. 의견 보내기처럼 주 행동 아래에서 따라오는 제출 버튼에 씁니다. 비활성은 `button-primary`와 같습니다.
- **버튼 공통:** 모서리는 `button-radius`, 좌우 여백은 `button-padding-x`(24px)입니다. 버튼 안의 아이콘은 `button-*-icon-*` 색을 씁니다.
- **chip:** 단일 선택 입력. 선택되면 파란 채움(`chip-primary-selected`)으로 바뀝니다. 작은 변형(`chip-sm`)은 화면 상단 요약 바와 드롭다운에 씁니다. 선택 색은 위계로 나눕니다: 핵심 선택은 `chip-primary-selected`(파랑), 한 단계 약한 선택(예: 피드백의 "도움됐어요/아쉬워요")은 `chip-secondary-selected`(연파랑), 가장 약한 하위 선택은 `chip-neutral-selected`(회색), 버튼 아래의 하위 칩(예: 아쉬운 이유)은 `chip-secondary-selected`에 `chip-sm` 크기를 씁니다. 입력 힌트 칩(메인의 "먹을 걸로" 등)은 `chip-secondary-selected`를 쓰고, 여러 개를 고를 수 있으며 다시 누르면 취소됩니다. 힌트 칩의 글자만 `ui-label`(14px / 500)입니다.
- **card:** 흰 채움, `card-border-default` 테두리, `card-radius` 모서리. 선택되면 2px `card-border-selected` 테두리와 우측 상단의 작은 체크 배지(28px 원, 15px 체크)가 붙습니다.
- **compare-card (`CompareCard`):** 비교 보드의 상품 카드. 모양과 선택 상태는 `card`와 같고, 크기는 `compare-card-*` 토큰으로 기기마다 달라집니다.
- **tag-neutral / tag-brand:** 카드 안의 짧은 속성 표시. 중립은 회색, 긍정·강조는 연파랑입니다.
- **panel-inverse:** 화면 하단의 어두운 비교 보드 요약, "피키의 한 줄". 그 안의 행동 버튼은 `button-primary`를 씁니다.
- **ui-button-primary / ui-button-neutral / ui-button-danger:** `components/ui/button.tsx`의 `default`·`secondary`·`destructive` variant. 회색 버튼은 앱의 연파랑 `button-secondary`와 헷갈리지 않도록 토큰 이름만 `neutral`입니다. 높이 32px의 작은 기본값입니다. `outline`·`ghost`·`link` variant와 `xs`~`lg`, `icon-*` 크기도 있습니다.
- **ui-input:** `components/ui/input.tsx`. 오류는 `aria-invalid`로 표시하면 `ui-input-border-invalid` 테두리와 링이 나옵니다.
- **ui-badge-primary:** `components/ui/badge.tsx`. variant는 default·secondary·outline·destructive·ghost·link.
- **ui-dialog:** `components/ui/dialog.tsx`. Base UI 기반이라 Trigger·Close는 `asChild`가 아니라 `render` prop으로 버튼을 넘깁니다(`<DialogTrigger render={<Button />}>`).

모든 컴포넌트의 variant·상태는 `/design-system` 페이지에서 한 화면으로 확인할 수 있습니다.

## Do's and Don'ts

- **Do** 하단 고정 CTA(`button-primary`)는 한 화면에 하나만 둡니다. 보조 행동은 `button-outline`이나 `ghost`로 낮춥니다. (목록 카드 안에서 반복되는 "A로 선택", "네이버에서 보기"는 카드마다 하나씩만 허용합니다.)
- **Do** 모든 페이지의 큰 제목은 `.title`(28px)로 통일합니다. 화면마다 제목 크기를 따로 정하지 않습니다.
- **Don't** 컴포넌트에 hex나 임의 색을 직접 쓰지 않습니다. `text-neutral-primary`, `bg-fg-brand-primary`처럼 시멘틱이나 컴포넌트 토큰만 씁니다. 프리미티브(`--ds-blue-50` 등)도 직접 쓰지 않습니다.
- **Don't** `danger` 계열을 장식이나 강조에 쓰지 않습니다. 오류와 파괴적 행동에만 씁니다. 선택됨·강조는 항상 `brand` 계열입니다.
- **Don't** shadcn 컴포넌트를 앱 화면에 기본 모서리(8~12px) 그대로 넣지 않습니다. 같은 화면 안에서 `radius-full`·`radius-large` 모서리와 섞이지 않도록 `rounded-full` 등으로 맞춥니다.
