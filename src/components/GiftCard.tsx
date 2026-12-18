"use client";

import Link from "next/link";
import { CheckIcon } from "./Icons";
import ProductBadges from "./ProductBadges";
import ProductImage from "./ProductImage";
import { Product, Recommendation } from "@/lib/types";
import { badgesFor, lowestPrice, won } from "@/lib/products";

/**
 * 추천 결과 카드. onToggle이 있으면 카드를 눌러 비교용으로 담고, 없으면 상세로 이동한다.
 * 외부 상품 링크는 여기가 아니라 비교 보드에서 상품을 선택했을 때 나온다.
 * peers: 같이 비교되는 상품들 — 뱃지는 이 안에서 서로 다른 정보만 보여준다.
 */
export default function GiftCard({
  product,
  rec,
  image,
  peers = [product],
  selected = false,
  onToggle,
}: {
  product: Product;
  rec?: Recommendation;
  image?: string;
  peers?: Product[];
  selected?: boolean;
  onToggle?: () => void;
}) {
  const body = (
    <>
      <ProductImage product={product} src={image} />
      <div className="min-w-0 flex-1">
        <ProductBadges badges={badgesFor(product, rec, peers)} className="mb-1.5 pr-8" />
        <p className="pr-8 text-label-lg font-extrabold leading-tight">{product.name}</p>
        <p className="mt-1 text-label-lg font-extrabold">{won(lowestPrice(product))}</p>
        <p className="mt-1 line-clamp-2 text-body-md leading-snug text-ink-500">
          {rec ? rec.one_line_pitch : product.summary}
        </p>
      </div>
      {onToggle && (
        <span
          className={`absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full border transition ${
            selected ? "border-brand-500 bg-brand-500 text-white" : "border-line bg-white text-ink-300"
          }`}
        >
          <CheckIcon size={15} />
        </span>
      )}
    </>
  );

  const cls = `relative flex gap-4 rounded-[var(--ds-radius-xl)] border bg-white p-4 text-left transition active:scale-[0.99] ${
    selected ? "border-2 border-brand-500" : "border-line"
  }`;

  return onToggle ? (
    <button type="button" aria-pressed={selected} onClick={onToggle} className={`${cls} w-full`}>
      {body}
    </button>
  ) : (
    <Link href={`/product/${product.id}`} className={cls}>
      {body}
    </Link>
  );
}
