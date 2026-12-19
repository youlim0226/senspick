import seed from "@/data/products.seed.json";
import { BUDGETS, BudgetLabel, Product, Recommendation } from "./types";

export const PRODUCTS = seed as Product[];

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);

export const lowestPrice = (p: Product) =>
  Math.min(...p.malls.map((m) => m.price));

export const highestPrice = (p: Product) =>
  Math.max(...p.malls.map((m) => m.price));

export const hasFastDelivery = (p: Product) =>
  p.malls.some((m) => m.delivery === "빠른 배송");

/** 카드를 눌렀을 때 이동할 외부 주소: productUrl이 있으면 그 주소, 없으면 상품명으로 만든 네이버 쇼핑 검색 */
export const productLink = (p: Product) =>
  p.productUrl ||
  `https://search.shopping.naver.com/search/all?query=${encodeURIComponent(p.name)}`;

export const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;

export const priceLabel = (p: Product) => {
  const lo = lowestPrice(p);
  const hi = highestPrice(p);
  return lo === hi ? won(lo) : `${won(lo)}~`;
};

export const budgetRange = (label: BudgetLabel) =>
  BUDGETS.find((b) => b.label === label)!;

/** 홈 피드용: 2~5만 원대 인기 큐레이션 */
export const featured = () =>
  PRODUCTS.filter((p) => {
    const price = lowestPrice(p);
    return price >= 20000 && price < 50000;
  });

/** 실패 시 보여줄 기본 큐레이션 카드 */
export const fallbackCards = () => featured().slice(0, 3);

export interface ProductBadge {
  text: string;
  tone: "brand" | "neutral";
}

/** 비교 보드처럼 좁은 곳에서 쓰는 짧은 뱃지 글자(공백 포함 최대 5글자). 넘으면 요약한다. */
export const BADGE_MAX_CHARS = 5;
const BADGE_SHORT: Record<string, string> = {
  "빠른 배송 가능": "빠른배송",
};
export function shortBadgeText(text: string): string {
  const mapped = BADGE_SHORT[text] ?? text.replace(/^구매처 (\d+곳)$/, "구매처$1");
  if (mapped.length <= BADGE_MAX_CHARS) return mapped;
  // "#미니멀 취향 저격" 같은 추천 사유는 핵심 단어(첫 단어)만 남긴다
  const first = mapped.split(/\s+/)[0];
  return first.length <= BADGE_MAX_CHARS ? first : first.slice(0, BADGE_MAX_CHARS);
}

/**
 * 비교하는 상품들(peers) 안에서 "서로 다른 점"만 뱃지로 보여준다.
 * 전부 같은 정보(예: 모두 빠른 배송)는 구분에 도움이 안 되므로 뱃지에서 뺀다. 최대 3개.
 */
export function badgesFor(
  product: Product,
  rec: Recommendation | undefined,
  peers: Product[],
): ProductBadge[] {
  const badges: ProductBadge[] = [];
  if (rec?.reason_tag) badges.push({ text: rec.reason_tag, tone: "brand" });

  if (peers.length > 1) {
    const prices = peers.map(lowestPrice);
    const min = Math.min(...prices);
    if (lowestPrice(product) === min && prices.filter((x) => x === min).length === 1) {
      badges.push({ text: "가장 저렴", tone: "neutral" });
    }
    const fast = peers.map(hasFastDelivery);
    if (fast.some((x) => x) && fast.some((x) => !x)) {
      badges.push({ text: hasFastDelivery(product) ? "빠른 배송 가능" : "일반 택배", tone: "neutral" });
    }
    const counts = new Set(peers.map((x) => x.malls.length));
    if (counts.size > 1) badges.push({ text: `구매처 ${product.malls.length}곳`, tone: "neutral" });
  }
  return badges.slice(0, 3);
}
