"use client";

import { startPageDuration, track } from "@/lib/analytics";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Ghost from "@/components/Ghost";
import CompareCard from "@/components/CompareCard";
import { BackIcon } from "@/components/Icons";
import RecommendFeedback from "@/components/RecommendFeedback";
import SwapText from "@/components/SwapText";
import { getProduct } from "@/lib/products";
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
    <main data-compare-count={items.length} className="px-(--ds-compare-board-padding) pb-80 pt-5">
      <header className="flex items-center gap-4 px-1">
        <button aria-label="뒤로" onClick={() => router.back()} className="p-1">
          <BackIcon />
        </button>
        <h1 className="text-subheading font-extrabold">비교 보드</h1>
      </header>

      <h2 className="title mt-6 px-1 md:px-0">
        {/* 폭이 충분하면 한 줄, 좁으면 어구 단위로 두 줄 */}
        <span className="inline-block">결정적인 차이만</span>{" "}
        <span className="inline-block">한 줄로 짚어 드려요</span>
      </h2>

      <div className="mt-6 grid grid-cols-[repeat(var(--compare-columns),minmax(0,1fr))] gap-(--ds-compare-board-gap)">
        {items.map(({ product, rec }) => {
          const on = chosen === product.id;
          return (
            <CompareCard
              key={product.id}
              product={product}
              rec={rec}
              image={result?.images?.[product.id]}
              peers={peers}
              selected={on}
              onToggle={() => {
                setTouched(true);
                touchedRef.current = true;
                setChosen(on ? null : product.id);
              }}
            />
          );
        })}

        {showFeedback && (
        <div className="col-span-full mt-2 animate-fadeIn">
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

      {/* 스크롤과 상관없이 화면 하단에 붙어 있는 "피키의 한 줄". 본문과 같은 폭으로 넓어진다 */}
      <div className="compare-width fixed bottom-0 left-1/2 z-30 w-full -translate-x-1/2 bg-gradient-to-t from-bg-neutral-primary via-bg-neutral-primary to-transparent px-(--ds-compare-board-padding) pb-4 pt-8">
        <section className="flex items-center gap-3 rounded-(--ds-radius-large) border border-neutral-primary/60 bg-fg-neutral-primary px-5 py-4 shadow-sm shadow-fg-neutral-inverse/5">
          <Ghost size={36} motion={pickLine ? "blink" : "search"} className="shrink-0" />
          <div className="@container min-w-0 flex-1">
            <span className="text-label-small font-extrabold text-brand-primary">피키의 한 줄</span>
            <p className="mt-0.5 min-h-[2lh] @md:min-h-[1lh] text-body-medium leading-snug text-neutral-primary" aria-live="polite">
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
