# Senspick 작업 규칙

## UI 작업
- UI를 만들거나 고치기 전에 **반드시 `DESIGN.md`를 먼저 읽는다.**
- `DESIGN.md`에 없는 **색·간격·반경(모서리) 값을 새로 만들지 않는다.** 필요하면 값을 임의로 정하지 말고, 먼저 `DESIGN.md`에 토큰을 추가할지 사용자에게 묻는다.
- 색은 시멘틱 토큰(`text-neutral-primary`, `bg-fg-brand-primary` 등)과 컴포넌트 토큰(`bg-button-primary-fg-default` 등)만 쓰고, 프리미티브(`--ds-blue-50` 등)와 hex·oklch·임의 값(`text-[#123456]`, `p-[13px]`, `rounded-[10px]` 등)을 컴포넌트에 직접 쓰지 않는다.
- 토큰을 바꿀 때는 `DESIGN.md`만 고친 뒤 `npx @google/design.md lint DESIGN.md`로 검사하고, `npx @google/design.md export --format css-tailwind DESIGN.md`로 `src/app/globals.css`의 `@theme static` 블록을 갱신한다.

## 컴포넌트 / Storybook
- UI 작업 전에 **Storybook MCP(`storybook`)로 기존 컴포넌트와 스토리를 먼저 확인**하고, 이미 있는 컴포넌트는 새로 만들지 않고 재사용·확장한다. (MCP는 `npm run storybook`이 켜져 있어야 연결된다. 연결이 안 되면 `src/components/ui/*.stories.tsx`를 직접 읽는다.)
- **새 컴포넌트를 만들면 `*.stories.tsx`도 같이 만든다.** variant와 상태(hover, focus, disabled, loading, invalid 등)를 각각 하나의 스토리로 둔다.
- 컴포넌트나 스타일을 바꾼 뒤에는 `stories-preview`로 관련 스토리의 미리보기 URL을 받아 확인한다.

## 기획
- 기능 범위와 마일스톤은 `../PRD.md`를 따른다. Won't 목록의 기능은 제안도 구현도 하지 않는다.

## 토큰 내보내기 주의
- `design.md export`가 만드는 `--spacing-*`·`--radius-*`는 Tailwind v4 기본 클래스(`max-w-sm`, `rounded-lg` 등)를 덮어써서 화면이 깨진다. `globals.css`에는 앞부분을 `--ds-`로 바꾼 일반 변수로 넣는다(`--radius-radius-small` → `--ds-radius-small`, `--spacing-space-small` → `--ds-space-small`).
- 프리미티브 색(`--color-blue-50` 등)도 Tailwind 기본 팔레트를 덮어쓰므로 `--ds-blue-50`처럼 바꿔 넣는다.
