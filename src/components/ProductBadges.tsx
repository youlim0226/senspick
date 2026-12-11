import type { ProductBadge } from "@/lib/products";

/** 상품 카드·비교 보드 공용 뱃지 줄. 비교하는 상품끼리 다른 정보만 넘겨서 쓴다. */
export default function ProductBadges({ badges, className = "" }: { badges: ProductBadge[]; className?: string }) {
  if (badges.length === 0) return null;
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {badges.map((b) => (
        <span
          key={b.text}
          className={`rounded-lg px-2.5 py-1 text-body-sm font-bold ${
            b.tone === "brand" ? "bg-brand-50 text-brand-700" : "bg-ink-100 text-ink-700 font-semibold"
          }`}
        >
          {b.text}
        </span>
      ))}
    </div>
  );
}
