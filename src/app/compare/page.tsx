"use client";

import { track } from "@/lib/analytics";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { BackIcon } from "@/components/Icons";
import ProductBadges from "@/components/ProductBadges";
import ProductImage from "@/components/ProductImage";
import { badgesFor, getProduct, lowestPrice, productLink, won } from "@/lib/products";
import { trackOutlinkClick } from "@/lib/track";
import { useSession } from "@/state/session";

const LETTERS = ["A", "B", "C", "D", "E"];

/** 화면 4 · 비교 보드: 담은 선물의 결정적 차이를 한 줄씩 */
export default function Compare() {
  const router = useRouter();
  const { result, selected } = useSession();

  const items = selected
    .map((id) => ({
      product: getProduct(id),
      rec: result?.recommendations.find((r) => r.product_id === id),
    }))
    .filter((x): x is { product: NonNullable<typeof x.product>; rec: NonNullable<typeof x.rec> } =>
      !!x.product && !!x.rec,
    );

  // 새로고침 등으로 담은 목록이 없어지면 추천 결과로 돌려보낸다
  useEffect(() => {
    if (items.length < 2) router.replace("/concierge");
  }, [items.length, router]);
  if (items.length < 2) return null;

  const peers = items.map((it) => it.product);
  const verdict = items.map((it, i) => `${LETTERS[i]}는 ${it.rec.comparison_point}`).join(" ");

  return (
    <main className="px-4 pb-36 pt-5">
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
        {items.map(({ product, rec }, i) => (
          <section key={product.id} className="card p-5">
            <div className="flex items-center gap-4">
              <ProductImage product={product} src={result?.images?.[product.id]} className="h-[72px] w-[72px]" />
              <div className="min-w-0">
                <p className="text-body-sm font-extrabold text-brand-500">{LETTERS[i]}</p>
                <p className="text-heading font-extrabold leading-tight">{product.name}</p>
                <p className="mt-1 text-body-md text-ink-500">{won(lowestPrice(product))}</p>
                <ProductBadges badges={badgesFor(product, rec, peers)} className="mt-2" />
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
              {LETTERS[i]} 상품 보러 가기
            </a>
          </section>
        ))}
      </div>

      {/* 스크롤과 상관없이 화면 하단에 붙어 있는 "피키의 한 줄" */}
      <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-[430px] -translate-x-1/2 bg-gradient-to-t from-white via-white to-transparent px-4 pb-4 pt-8">
        <section className="flex items-start gap-3 rounded-[var(--ds-radius-xl)] bg-ink-900 px-5 py-4 text-white">
          <span className="shrink-0 text-label-sm font-extrabold text-[#6FA8FF]">피키의 한 줄</span>
          <p className="text-body-md leading-snug">{verdict}</p>
        </section>
      </div>
    </main>
  );
}
