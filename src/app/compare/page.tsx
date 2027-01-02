"use client";

import { startPageDuration, track } from "@/lib/analytics";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Ghost from "@/components/Ghost";
import { BackIcon, CheckIcon } from "@/components/Icons";
import ProductBadges from "@/components/ProductBadges";
import RecommendFeedback from "@/components/RecommendFeedback";
import SwapText from "@/components/SwapText";
import ProductImage from "@/components/ProductImage";
import { badgesFor, getProduct, lowestPrice, shortBadgeText, won } from "@/lib/products";
import { sendFeedback } from "@/lib/track";
import { withEulReul } from "@/lib/utils";
import { useSession } from "@/state/session";

// 피키의 한 줄이 떠오른 다음에 피키가 고른 카드를 체크한다
const PICK_DELAY_MS = 700;

/** 화면 4 · 비교 보드: 담은 선물의 결정적 차이를 한 줄씩 */
export default function Compare() {
  const router = useRouter();
  const { result, selected, filters, chat } = useSession();
  useEffect(() => startPageDuration("compare"), []);

  const items = selected
    .map((id) => ({
      product: getProduct(id),
      rec: result?.recommendations.find((r) => r.product_id === id),
    }))
    .filter((x): x is { product: NonNullable<typeof x.product>; rec: NonNullable<typeof x.rec> } =>
      !!x.product && !!x.rec,
    );

  // 피키의 한 줄: 채팅 취향에 가장 가까운 상품 하나를 골라 한 줄로 알려준다
  const idsKey = items.map((it) => it.product.id).join(",");
  const [chosen, setChosen] = useState<string | null>(null);
  const [pickLine, setPickLine] = useState<string | null>(null);
  const [lines, setLines] = useState<Record<string, string>>({});
  // 유저가 카드를 직접 누른 뒤에는 고른 상품에 맞는 한 줄로 바꾼다
  const [touched, setTouched] = useState(false);
  const touchedRef = useRef(false);
  // 피키의 한 줄이 나오고 3초 뒤에 피드백을 보여준다
  const [showFeedback, setShowFeedback] = useState(false);
  useEffect(() => {
    if (!pickLine) return;
    const t = setTimeout(() => setShowFeedback(true), 3000);
    return () => clearTimeout(t);
  }, [pickLine]);
  useEffect(() => {
    const ids = idsKey ? idsKey.split(",") : [];
    if (ids.length < 2) return;
    let alive = true;
    let pickTimer: ReturnType<typeof setTimeout> | undefined;
    setPickLine(null);
    setLines({});
    const fallback = () => {
      const names = ids.map((id) => getProduct(id)).filter((p): p is NonNullable<typeof p> => !!p);
      const first = names[0];
      return `${withEulReul(first.short_name ?? first.name)} 가장 무난하게 고르기 좋아요.`;
    };
    fetch("/api/compare-pick", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ product_ids: ids, filters, text: chat }),
      signal: AbortSignal.timeout(20_000),
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { line?: string; product_id?: string; lines?: Record<string, string> }) => {
        if (!alive) return;
        setPickLine(d.line || fallback());
        setLines(d.lines ?? {});
        // 피키가 고른 상품을 미리 선택해 둔다. 유저가 먼저 직접 골랐다면 그대로 둔다
        const picked = d.product_id;
        if (picked && ids.includes(picked))
          pickTimer = setTimeout(() => {
            if (!touchedRef.current) setChosen(picked);
          }, PICK_DELAY_MS);
      })
      .catch(() => alive && setPickLine(fallback()));
    return () => {
      alive = false;
      clearTimeout(pickTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idsKey, chat]);

  // 새로고침 등으로 담은 목록이 없어지면 추천 결과로 돌려보낸다
  useEffect(() => {
    if (items.length < 2) router.replace("/concierge");
  }, [items.length, router]);
  if (items.length < 2) return null;

  const peers = items.map((it) => it.product);
  return (
    <main className="px-4 pb-80 pt-5">
      <header className="flex items-center gap-4 px-1">
        <button aria-label="뒤로" onClick={() => router.back()} className="p-1">
          <BackIcon />
        </button>
        <h1 className="text-subheading font-extrabold">비교 보드</h1>
      </header>

      <h2 className="title mt-6 px-1">
        결정적인 차이만
        <br />한 줄로 짚어 드려요
      </h2>

      <div className="mt-6 grid grid-cols-2 gap-2">
        {items.map(({ product, rec }) => {
          const on = chosen === product.id;
          return (
            <button
              key={product.id}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setTouched(true);
                touchedRef.current = true;
                setChosen(on ? null : product.id);
              }}
              className={`relative flex flex-col rounded-(--ds-card-radius) border bg-card-fg-default p-4 text-left transition active:scale-[0.99] ${
                on ? "border-card-border-selected ring-1 ring-inset ring-card-border-selected" : "border-card-border-default"
              }`}
            >
              <span
                className={`absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border transition ${
                  on ? "check-pop border-brand-primary bg-fg-brand-primary text-neutral-inverse" : "border-neutral-primary bg-fg-neutral-primary text-icon-neutral-subtle"
                }`}
              >
                <CheckIcon size={15} />
              </span>
              <ProductImage product={product} src={result?.images?.[product.id]} className="h-[72px] w-[72px]" />
              <div className="mt-3 min-w-0">
                <ProductBadges
                  badges={badgesFor(product, rec, peers).map((b) => ({ ...b, text: shortBadgeText(b.text) }))}
                  max={2} inline
                  className="mb-1.5"
                />
                <p className="line-clamp-2 h-[2lh] text-subheading font-extrabold leading-tight">{product.name}</p>
                <p className="mt-1 text-body-medium font-medium text-neutral-primary">{won(lowestPrice(product))}</p>
              </div>
              <p className="mt-3 w-full rounded-(--ds-radius-medium) bg-neutral-secondary px-3 py-2.5 text-body-small leading-snug">
                {rec.comparison_point}
              </p>
            </button>
          );
        })}

        {showFeedback && (
        <div className="col-span-2 mt-2 animate-fadeIn">
        <RecommendFeedback
          onSubmit={(choice, text, reasons) => {
            track("Compare Feedback", {
              helpful: choice === "helpful",
              reasons: reasons.join(","), // 고정된 선택지 id만 보낸다
              text_length: text.length, // 의견 내용은 분석 도구로 보내지 않는다
              product_count: items.length,
            });
            sendFeedback({
              helpful: choice === "helpful",
              reasons,
              text,
              product_ids: items.map((it) => it.product.id),
            });
          }}
        />
        </div>
        )}
      </div>

      {/* 스크롤과 상관없이 화면 하단에 붙어 있는 "피키의 한 줄" */}
      <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-[430px] -translate-x-1/2 bg-gradient-to-t from-bg-neutral-primary via-bg-neutral-primary to-transparent px-4 pb-4 pt-8">
        <section className="flex items-center gap-3 rounded-(--ds-radius-large) border border-neutral-primary/60 bg-fg-neutral-primary px-5 py-4 shadow-sm shadow-fg-neutral-inverse/5">
          <Ghost size={36} motion={pickLine ? "blink" : "search"} className="shrink-0" />
          <div className="min-w-0 flex-1">
            <span className="text-label-small font-extrabold text-brand-primary">피키의 한 줄</span>
            <p className="mt-0.5 min-h-[2lh] text-body-medium leading-snug text-neutral-primary" aria-live="polite">
              <SwapText
                enter="rise"
                text={(touched && chosen && lines[chosen]) || pickLine}
                placeholder="고르는 중이에요…"
                className="line-clamp-3"
              />
            </p>
          </div>
        </section>
        <button
          type="button"
          className="btn-primary mt-3"
          disabled={!chosen}
          onClick={() => {
            if (!chosen) return;
            track("Product Select", { product_id: chosen });
            router.push(`/product/${chosen}`);
          }}
        >
          상품 선택하기
        </button>
      </div>
    </main>
  );
}
