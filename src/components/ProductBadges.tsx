import type { ProductBadge } from "@/lib/products";

/** 상품 카드·비교 보드 공용 뱃지 줄. 비교하는 상품끼리 다른 정보만 넘겨서 쓴다. */
export default function ProductBadges({
  badges,
  className = "",
  max,
  inline = false,
}: {
  badges: ProductBadge[];
  className?: string;
  /** 보여줄 최대 개수 (넘는 뱃지는 숨긴다) */
  max?: number;
  /** true면 줄바꿈 없이 한 줄에 나란히. 좁으면 긴 뱃지(추천 사유)가 말줄임으로 줄어든다 */
  inline?: boolean;
}) {
  const shown = max ? badges.slice(0, max) : badges;
  if (shown.length === 0) return null;
  return (
    <div className={`flex ${inline ? "gap-1" : "flex-wrap gap-2"} ${className}`}>
      {shown.map((b) => (
        <span
          key={b.text}
          title={inline ? b.text : undefined}
          className={`rounded-(--ds-tag-radius) py-1 text-caption font-bold ${inline ? "px-2" : "px-2.5"} ${
            inline ? (b.tone === "brand" ? "min-w-0 truncate" : "shrink-0 whitespace-nowrap") : ""
          } ${b.tone === "brand" ? "bg-tag-brand-fg-default text-tag-brand-text-default" : "bg-tag-neutral-fg-default text-tag-neutral-text-default font-semibold"}`}
        >
          {b.text}
        </span>
      ))}
    </div>
  );
}
