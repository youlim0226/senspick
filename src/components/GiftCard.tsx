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
    <div className="relative flex gap-4 p-4">
      <ProductImage product={product} src={image} />
      <div className="min-w-0 flex-1">
        <ProductBadges badges={badgesFor(product, rec, peers)} className="mb-1.5 pr-8" />
        <p className="pr-8 text-label-large font-extrabold leading-tight">{product.name}</p>
        <p className="mt-1 text-label-large font-extrabold">{won(lowestPrice(product))}</p>
        <p className="mt-1 line-clamp-2 text-body-medium leading-snug text-neutral-tertiary">
          {rec ? rec.one_line_pitch : product.summary}
        </p>
      </div>
      {onToggle && (
        <span
          className={`absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full border transition ${
            selected ? "check-pop border-brand-primary bg-fg-brand-primary text-neutral-inverse" : "border-neutral-primary bg-fg-neutral-primary text-icon-neutral-subtle"
          }`}
        >
          <CheckIcon size={15} />
        </span>
      )}
    </div>
  );

  // 선택하면 테두리가 1px → 2px로 두꺼워진다. 선택 전에는 p-px로 1px을 미리 비워 두어
  // 두 상태의 글자 폭이 같고, 그래서 설명의 줄바꿈 위치도 바뀌지 않는다
  const cls = `block rounded-(--ds-card-radius) bg-card-fg-default text-left transition active:scale-[0.99] ${
    selected ? "border-2 border-card-border-selected" : "border border-card-border-default p-px"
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
