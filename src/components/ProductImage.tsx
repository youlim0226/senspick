"use client";

import { useState } from "react";
import { Product } from "@/lib/types";

/** 실제 판매 상품 이미지(직접 등록 → 네이버 검색 순). 없거나 불러오지 못하면 이모지 타일로 대체한다. */
export default function ProductImage({
  product,
  src,
  className = "h-[84px] w-[84px]",
}: {
  product: Product;
  src?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  // 직접 등록한 이미지(image_url)가 있으면 그것을, 없으면 네이버 검색 이미지를 쓴다
  const url = product.image_url || src;
  if (url && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={url}
        alt={product.name}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`shrink-0 rounded-(--ds-radius-medium) border border-neutral-primary bg-fg-neutral-primary object-cover ${className}`}
      />
    );
  }
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-(--ds-radius-medium) bg-gradient-to-br text-[34px] ${product.tint} ${className}`}
    >
      {product.emoji}
    </div>
  );
}
