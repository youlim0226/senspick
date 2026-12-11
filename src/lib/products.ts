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
