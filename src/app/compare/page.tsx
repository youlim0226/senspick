"use client";

import { track } from "@/lib/analytics";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { BackIcon } from "@/components/Icons";
import ProductBadges from "@/components/ProductBadges";
import ProductImage from "@/components/ProductImage";
import { badgesFor, getProduct, lowestPrice, productLink, won } from "@/lib/products";
import { trackOutlinkClick } from "@/lib/track";
import { Product } from "@/lib/types";
import { useSession } from "@/state/session";

const KEYWORD_COUNT = 2;

/** 키워드 → [이어지는 말(~고), 사람을 꾸미는 말(~는/~한)]. "향을 좋아하고 감성적인 사람"처럼 잇는다. */
const TRAIT_PHRASE: Record<string, [string, string]> = {
  감성: ["감성적이고", "감성적인"],
  실용: ["실용적이고", "실용적인"],
  미니멀: ["미니멀하고", "미니멀한"],
  인테리어: ["인테리어에 관심 많고", "인테리어에 관심 많은"],
  사무실: ["사무실에서 오래 지내고", "사무실에서 오래 지내는"],
  힐링: ["힐링이 필요하고", "힐링이 필요한"],
  미식: ["미식을 즐기고", "미식을 즐기는"],
  건강: ["건강을 챙기고", "건강을 챙기는"],
  간식: ["간식을 좋아하고", "간식을 좋아하는"],
  향기: ["향을 좋아하고", "향을 좋아하는"],
  커피: ["커피를 좋아하고", "커피를 좋아하는"],
  요리: ["요리를 즐기고", "요리를 즐기는"],
  식물: ["식물을 좋아하고", "식물을 좋아하는"],
  달콤: ["달콤한 걸 좋아하고", "달콤한 걸 좋아하는"],
  재미: ["재미를 찾고", "재미를 찾는"],
  친목: ["사람들과 어울리길 좋아하고", "사람들과 어울리길 좋아하는"],
  게임: ["게임을 즐기고", "게임을 즐기는"],
  파티: ["파티를 좋아하고", "파티를 좋아하는"],
  정성: ["정성을 중요하게 여기고", "정성을 중요하게 여기는"],
  플라워: ["꽃을 좋아하고", "꽃을 좋아하는"],
};

/** 마지막 글자에 받침이 있는지 (한글·숫자·일부 영문). 은/는 고르기용 */
function hasBatchim(word: string) {
  const ch = word.trim().slice(-1);
  const code = ch.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) return (code - 0xac00) % 28 !== 0;
  if (/[0-9]/.test(ch)) return "013678".includes(ch);
  return /[lmnr]/i.test(ch); // 엘·엠·엔·알
}

/** "디퓨저는 향을 좋아하고 감성적인 사람한테 추천해요." */
function sentenceFor(name: string, keywords: string[]) {
  const phrases = keywords.map((k): [string, string] => TRAIT_PHRASE[k] ?? [`${k} 취향이고`, `${k} 취향인`]);
  const last = phrases.length - 1;
  const traits = phrases.map((ph, i) => (i === last ? ph[1] : ph[0])).join(" ");
  return `${name}${hasBatchim(name) ? "은" : "는"} ${traits} 사람한테 추천해요.`;
}

/**
 * 상품의 취향 키워드(traits)에서 핵심 단어만 뽑는다.
 * 비교하는 상품 중 가진 곳이 적은 단어일수록 그 상품을 구별해 주므로 먼저 보여준다.
 * (개수가 같으면 상품에 적힌 순서를 따른다.)
 */
function keywordsFor(product: Product, peers: Product[]) {
  const holders = (t: string) => peers.filter((p) => p.traits.includes(t)).length;
  return product.traits
    .map((t, i) => ({ t, i, n: holders(t) }))
    .sort((x, y) => x.n - y.n || x.i - y.i)
    .slice(0, KEYWORD_COUNT)
    .map((x) => x.t);
}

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
  const summary = items.map((it) => ({
    key: it.product.id,
    emoji: it.product.emoji,
    text: sentenceFor(it.product.short_name ?? it.product.name, keywordsFor(it.product, peers)),
  }));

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
      </div>

      {/* 스크롤과 상관없이 화면 하단에 붙어 있는 "피키의 한 줄" */}
      <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-[430px] -translate-x-1/2 bg-gradient-to-t from-white via-white to-transparent px-4 pb-4 pt-8">
        <section className="flex items-start gap-4 rounded-[var(--ds-radius-xl)] bg-ink-900 px-5 py-4 text-white">
          <span className="shrink-0 text-label-sm font-extrabold text-[#6FA8FF]">피키의 한 줄</span>
          <ul className="min-w-0 flex-1 space-y-1.5">
            {summary.map((row) => (
              <li key={row.key} className="text-body-md leading-snug">
                <span aria-hidden="true">{row.emoji}</span> {row.text}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
