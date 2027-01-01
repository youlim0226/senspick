import { parse } from "yaml";
// 토큰의 원본은 DESIGN.md의 YAML 프런트매터. 문서가 바뀌면 이 페이지도 같이 바뀐다.
import designMd from "../../DESIGN.md?raw";

type Typography = {
  fontFamily: string;
  fontSize: string;
  fontWeight: number;
  lineHeight: number;
  letterSpacing?: string;
};
type Tokens = {
  colors: Record<string, string>;
  typography: Record<string, Typography>;
  spacing: Record<string, string>;
  rounded: Record<string, string>;
};

const tokens = parse(designMd.split("---")[1]) as Tokens;

/** "{colors.blue-50}" → "blue-50". 값(#0066FF, 8px)이면 null */
const refOf = (value: string) => value.match(/^\{[^.]+\.(.+)\}$/)?.[1] ?? null;
/** 참조를 끝까지 따라가 실제 값을 구한다 */
const resolve = (group: Record<string, string>, value: string): string => {
  const ref = refOf(value);
  return ref ? resolve(group, group[ref]) : value;
};

const SEMANTIC = /^(text|icon|fg|bg|border)-/;
const COLOR_LAYERS = [
  { title: "Colors · 프리미티브", match: (name: string, value: string) => !refOf(value) },
  { title: "Colors · 시멘틱", match: (name: string, value: string) => !!refOf(value) && SEMANTIC.test(name) },
  { title: "Colors · 컴포넌트", match: (name: string, value: string) => !!refOf(value) && !SEMANTIC.test(name) },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="not-prose mb-12">
      <h2 className="mb-4 text-xl font-extrabold">{title}</h2>
      {children}
    </section>
  );
}

export function ColorTokens() {
  return (
    <>
      {COLOR_LAYERS.map(({ title, match }) => (
        <Section key={title} title={title}>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4">
            {Object.entries(tokens.colors)
              .filter(([name, value]) => match(name, value))
              .map(([name, value]) => (
                <div key={name} className="flex flex-col gap-2">
                  <div
                    className="h-16 rounded-lg ring-1 ring-foreground/10"
                    // 프리미티브만 globals.css에서 --ds- 이름을 쓴다
                    style={{ background: `var(--${refOf(value) ? "color" : "ds"}-${name})` }}
                  />
                  <div className="text-sm font-bold break-words">{name}</div>
                  <code className="text-xs break-all text-muted-foreground">{refOf(value) ?? value}</code>
                </div>
              ))}
          </div>
        </Section>
      ))}
    </>
  );
}

export function TypographyTokens() {
  return (
    <Section title="Typography">
      <div className="flex flex-col gap-5">
        {Object.entries(tokens.typography).map(([name, t]) => (
          <div key={name} className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
            <code className="w-56 shrink-0 text-xs text-muted-foreground">
              {name} · {t.fontSize} / {t.fontWeight} / {t.lineHeight}
              {t.letterSpacing ? ` / ${t.letterSpacing}` : ""}
            </code>
            <span
              style={{
                fontFamily: t.fontFamily,
                fontSize: t.fontSize,
                fontWeight: t.fontWeight,
                lineHeight: t.lineHeight,
                letterSpacing: t.letterSpacing,
              }}
            >
              센스픽, 마음에 쏙 드는 선물 추천
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function SpacingTokens() {
  return (
    <Section title="Spacing">
      <div className="flex flex-col gap-3">
        {Object.entries(tokens.spacing).map(([name, value]) => (
          <div key={name} className="flex items-center gap-4">
            <code className="w-56 shrink-0 text-sm font-bold">{name}</code>
            <div className="h-4 rounded-sm bg-fg-brand-primary" style={{ width: resolve(tokens.spacing, value), maxWidth: "70%" }} />
            <code className="text-xs text-muted-foreground">{refOf(value) ?? value}</code>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function RoundedTokens() {
  return (
    <Section title="Rounded">
      <div className="flex flex-wrap gap-6">
        {Object.entries(tokens.rounded).map(([name, value]) => (
          <div key={name} className="flex flex-col items-center gap-2">
            <div
              className="size-24 border border-brand-primary bg-fg-brand-secondary"
              style={{ borderRadius: resolve(tokens.rounded, value) }}
            />
            <code className="text-xs">
              {name} · {refOf(value) ?? value}
            </code>
          </div>
        ))}
      </div>
    </Section>
  );
}
