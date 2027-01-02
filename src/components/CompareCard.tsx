import { CheckIcon } from "./Icons";
import ProductBadges from "./ProductBadges";
import ProductImage from "./ProductImage";
import { badgesFor, lowestPrice, shortBadgeText, won } from "@/lib/products";
import { Product, Recommendation } from "@/lib/types";

/**
 * 비교 보드의 상품 카드. 누르면 선택된다.
 * 이미지 크기와 안쪽 여백은 --ds-compare-card-* 토큰을 쓰고, 값은 기기(휴대폰·태블릿·PC)마다 달라진다.
 */
export default function CompareCard({
  product,
  rec,
  image,
  peers = [product],
  selected = false,
  onToggle,
}: {
  product: Product;
  rec: Recommendation;
  image?: string;
  /** 같이 비교되는 상품들. 뱃지는 이 안에서 서로 다른 정보만 보여준다 */
  peers?: Product[];
  selected?: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={`relative flex flex-col rounded-(--ds-card-radius) border bg-card-fg-default p-(--ds-compare-card-padding) text-left transition active:scale-[0.99] ${
        selected ? "border-card-border-selected ring-1 ring-inset ring-card-border-selected" : "border-card-border-default"
      }`}
    >
      <span
        className={`absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border transition ${
          selected ? "check-pop border-brand-primary bg-fg-brand-primary text-neutral-inverse" : "border-neutral-primary bg-fg-neutral-primary text-icon-neutral-subtle"
        }`}
      >
        <CheckIcon size={15} />
      </span>
      <ProductImage product={product} src={image} className="size-(--ds-compare-card-image)" />
      <div className="mt-3 w-full min-w-0">
        <ProductBadges
          badges={badgesFor(product, rec, peers).map((b) => ({ ...b, text: shortBadgeText(b.text) }))}
          max={2} inline
          className="mb-1.5"
        />
        <p className="line-clamp-2 h-[2lh] text-subheading font-extrabold leading-tight">{product.name}</p>
        <p className="mt-1 text-body-medium font-medium text-neutral-primary">{won(lowestPrice(product))}</p>
      </div>
      <p className="mt-3 w-full rounded-(--ds-radius-medium) bg-neutral-secondary px-3 py-2.5 text-body-small leading-snug">
        {rec.comparison_point}
      </p>
    </button>
  );
}
