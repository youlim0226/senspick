"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { BackIcon, CheckIcon, CopyIcon } from "@/components/Icons";
import ProductImage from "@/components/ProductImage";
import { getProduct, won } from "@/lib/products";
import { makeMessages } from "@/lib/messages";
import { startPageDuration, track } from "@/lib/analytics";
import { trackOutlinkClick } from "@/lib/track";
import { useSession } from "@/state/session";

type Tone = "warm" | "witty" | "casual" | "short";

const TONES: { id: Tone; label: string }[] = [
  { id: "warm", label: "다정하게" },
  { id: "witty", label: "유쾌하게" },
  { id: "casual", label: "반말" },
  { id: "short", label: "짧게" },
];

function Detail() {
  const { id } = useParams<{ id: string }>();
  const pick = useSearchParams().get("pick");
  const router = useRouter();
  const { filters, result } = useSession();
  const [tone, setTone] = useState<Tone>("warm");
  const [copied, setCopied] = useState(false);
  const [edits, setEdits] = useState<Partial<Record<Tone, string>>>({});

  const product = getProduct(id);

  // 제휴 링크 CTR의 분모: 상품 상세를 본 횟수 (Outlink Click / Product View)
  useEffect(() => {
    if (product) track("Product View", { product_id: product.id });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id]);

  // 구매처 선택 화면 체류 시간
  useEffect(() => startPageDuration("product"), []);
  if (!product) {
    return (
      <main className="p-8 text-center">
        <p className="text-neutral-tertiary">상품을 찾을 수 없어요.</p>
        <button className="btn-primary mt-6" onClick={() => router.push("/home")}>
          홈으로
        </button>
      </main>
    );
  }

  // 네이버 쇼핑 검색 결과가 있으면 그것을, 없으면 시드의 제휴몰 정보를 쓴다
  const live = result?.offers?.[product.id];
  const malls = [...(live?.length ? live : product.malls)].sort((a, b) => a.price - b.price);

  // 1순위 상품은 AI가 만든 메시지를, 나머지는 상황별 템플릿을 쓴다
  const isTop = result?.recommendations[0]?.product_id === product.id;
  const messages = { ...makeMessages(product, filters.occasion), ...(isTop && result ? result.messages : {}) };
  const text = edits[tone] ?? messages[tone]; // 직접 고친 문구가 있으면 그것을 쓴다

  const copy = async () => {
    // 메시지 내용은 보내지 않는다 (톤과 직접 고쳤는지만)
    track("Message Copy", { product_id: product.id, tone, edited: edits[tone] !== undefined });
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main className="px-5 pb-12 pt-5">
      <header className="flex items-center gap-4">
        <button aria-label="뒤로" onClick={() => router.back()} className="p-1">
          <BackIcon />
        </button>
        <h1 className="text-heading font-extrabold">구매처 선택</h1>
      </header>

      <h2 className="title mt-6">구매처 {malls.length}곳을 찾았어요</h2>

      {/* 고른 선물과 구매처를 한 카드에 묶는다. 구매처가 여러 곳이면 줄만 늘어난다 */}
      <section className="card mt-4 px-4">
        <div className="flex items-center gap-4 py-4">
          <ProductImage product={product} src={result?.images?.[product.id]} className="h-18 w-18" />
          <div className="min-w-0">
            <p className="text-body-small text-neutral-tertiary">{pick ? `${pick} · ` : ""}선택한 선물</p>
            <p className="mt-1 break-keep text-subheading font-extrabold leading-tight">{product.name}</p>
          </div>
        </div>
        <ul>
          {malls.map((m, i) => (
            <li
              key={`${m.mall}-${i}`}
              className="flex items-center justify-between gap-3 border-t border-neutral-primary py-4"
            >
              <div className="min-w-0">
                <p className="truncate text-label-small font-semibold text-neutral-secondary">{m.mall}</p>
                <p className="mt-1 whitespace-nowrap text-heading font-extrabold">{won(m.price)}</p>
                <p
                  className={`mt-1 break-keep text-body-small ${
                    m.delivery === "빠른 배송" ? "font-semibold text-brand-strong" : "text-neutral-tertiary"
                  }`}
                >
                  {m.delivery ?? "배송은 판매처에서 확인"}
                </p>
              </div>
              <a
                href={m.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackOutlinkClick({ product_id: product.id, mall: m.mall, source: m.source ?? "seed" })
                }
                className="shrink-0 rounded-full bg-fg-brand-primary px-4 py-3 text-label-medium font-bold text-neutral-inverse transition active:scale-95"
              >
                네이버에서 보기
              </a>
            </li>
          ))}
        </ul>
      </section>
      <p className="mt-3 break-keep text-body-small text-neutral-tertiary">
        표시된 가격은 대표 가격이며 실제 판매가, 배송과 다를 수 있어요.
      </p>

      <section className="mt-9">
        <h3 className="text-heading font-extrabold">이 선물과 함께 보낼 한 줄 메시지</h3>
        <p className="mt-1 text-body-small text-neutral-tertiary">선물하기 메시지 칸이나 카톡에 붙여 넣어보세요.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {TONES.map((t) => (
            <button key={t.id} className="chip" data-active={tone === t.id} data-tone="secondary" onClick={() => setTone(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
        <textarea
          value={text}
          onChange={(e) => setEdits((prev) => ({ ...prev, [tone]: e.target.value }))}
          rows={3}
          maxLength={200}
          aria-label="함께 보낼 한 줄 메시지 (직접 수정할 수 있어요)"
          className="mt-3 block w-full resize-none rounded-(--ds-radius-medium) border border-transparent bg-neutral-secondary p-4 text-body-medium leading-relaxed outline-none transition focus:border-brand-primary"
        />
        <button className="btn-outline mt-3" onClick={copy}>
          {copied ? (
            <>
              <CheckIcon size={20} /> 복사됐어요
            </>
          ) : (
            <>
              <CopyIcon size={20} /> 메시지 복사
            </>
          )}
        </button>
      </section>
    </main>
  );
}

/** 화면 5 · 구매처 선택 + 한 줄 메시지 */
export default function ProductDetail() {
  return (
    <Suspense>
      <Detail />
    </Suspense>
  );
}
