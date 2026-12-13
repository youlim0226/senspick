"use client";

import { track } from "@/lib/analytics";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Ghost from "@/components/Ghost";
import { BackIcon } from "@/components/Icons";
import ProductBadges from "@/components/ProductBadges";
import RecommendFeedback from "@/components/RecommendFeedback";
import ProductImage from "@/components/ProductImage";
import { badgesFor, getProduct, lowestPrice, productLink, won } from "@/lib/products";
import { sendFeedback, trackOutlinkClick } from "@/lib/track";
import { withEulReul } from "@/lib/utils";
import { useSession } from "@/state/session";


/** 화면 4 · 비교 보드: 담은 선물의 결정적 차이를 한 줄씩 */
export default function Compare() {
  const router = useRouter();
  const { result, selected, filters, chat } = useSession();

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
  const [pickLine, setPickLine] = useState<string | null>(null);
  useEffect(() => {
    const ids = idsKey ? idsKey.split(",") : [];
    if (ids.length < 2) return;
    let alive = true;
    setPickLine(null);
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
      .then((d: { line?: string }) => alive && setPickLine(d.line || fallback()))
      .catch(() => alive && setPickLine(fallback()));
    return () => {
      alive = false;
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

      <div className="mt-6 space-y-3.5">
        {items.map(({ product, rec }) => (
          <section key={product.id} className="card p-5">
            <div className="flex items-center gap-4">
              <ProductImage product={product} src={result?.images?.[product.id]} className="h-[72px] w-[72px]" />
              <div className="min-w-0">
                <ProductBadges badges={badgesFor(product, rec, peers)} className="mb-1.5" />
                <p className="text-heading font-extrabold leading-tight">{product.name}</p>
                <p className="mt-1 text-body-md text-ink-500">{won(lowestPrice(product))}</p>
              </div>
            </div>
            <p className="mt-4 rounded-[var(--ds-radius-lg)] bg-surface px-4 py-3 text-body-md leading-snug">
              {rec.comparison_point}
            </p>
            <a
              href={productLink(product)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-4 !py-3.5"
              onClick={() => {
                track("Outlink Click", { product_id: product.id, has_product_url: !!product.productUrl });
                trackOutlinkClick({
                  product_id: product.id,
                  mall: product.productUrl ? "상품 링크" : "네이버 쇼핑 검색",
                  source: "seed",
                });
              }}
            >
              상품 보러 가기
            </a>
          </section>
        ))}

        <RecommendFeedback
          onSubmit={(choice, text) => {
            track("Compare Feedback", {
              helpful: choice === "helpful",
              text_length: text.length, // 의견 내용은 분석 도구로 보내지 않는다
              product_count: items.length,
            });
            sendFeedback({
              helpful: choice === "helpful",
              text,
              product_ids: items.map((it) => it.product.id),
            });
          }}
        />
      </div>

      {/* 스크롤과 상관없이 화면 하단에 붙어 있는 "피키의 한 줄" */}
      <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-[430px] -translate-x-1/2 bg-gradient-to-t from-white via-white to-transparent px-4 pb-4 pt-8">
        <section className="flex items-center gap-3 rounded-[var(--ds-radius-xl)] bg-ink-900 px-5 py-4 text-white">
          <Ghost size={36} className="shrink-0" />
          <span className="shrink-0 text-label-sm font-extrabold text-[#6FA8FF]">피키의 한 줄</span>
          <p className="min-w-0 flex-1 text-body-md leading-snug" aria-live="polite">
            {pickLine ?? <span className="text-ink-300">고르는 중이에요…</span>}
          </p>
        </section>
      </div>
    </main>
  );
}
