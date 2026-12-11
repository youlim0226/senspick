import { Mall, Product } from "./types";

/**
 * 네이버 쇼핑 검색 API (서버 전용).
 * 실시간 크롤링이 아니라 검색 API가 주는 대표 가격·링크만 쓴다.
 * 배송 방식은 API가 제공하지 않으므로 시드에 같은 몰이 있을 때만 채우고 아니면 null.
 */

const ENDPOINT = "https://openapi.naver.com/v1/search/shop.json";
const TTL_MS = 10 * 60 * 1000;
export interface ShopData {
  offers: Mall[];
  /** 검색된 실제 판매 상품의 대표 이미지 */
  image: string | null;
}
const cache = new Map<string, { at: number; data: ShopData }>();

interface NaverItem {
  title: string;
  link: string;
  image?: string;
  lprice: string;
  mallName: string;
}

export const naverEnabled = () =>
  !!process.env.NAVER_CLIENT_ID && !!process.env.NAVER_CLIENT_SECRET;

const stripTags = (s: string) => s.replace(/<[^>]*>/g, "");

export async function fetchShopData(product: Product): Promise<ShopData> {
  const empty: ShopData = { offers: [], image: null };
  if (!naverEnabled()) return empty;

  const hit = cache.get(product.id);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.data;

  try {
    const url = `${ENDPOINT}?query=${encodeURIComponent(product.name)}&display=20&sort=sim`;
    const res = await fetch(url, {
      headers: {
        "X-Naver-Client-Id": process.env.NAVER_CLIENT_ID!,
        "X-Naver-Client-Secret": process.env.NAVER_CLIENT_SECRET!,
      },
      signal: AbortSignal.timeout(4000),
      cache: "no-store",
    });
    if (!res.ok) return empty;
    const json = (await res.json()) as { items?: NaverItem[] };

    const seen = new Set<string>();
    const offers: Mall[] = [];
    let image: string | null = null;
    for (const item of json.items ?? []) {
      if (!image && item.image?.startsWith("https://")) image = item.image;
      const price = Number(item.lprice);
      const mall = stripTags(item.mallName || "").trim() || "네이버쇼핑";
      if (!price || seen.has(mall) || !item.link.startsWith("https://")) continue;
      seen.add(mall);
      const seedMall = product.malls.find((m) => mall.includes(m.mall));
      offers.push({
        mall,
        price,
        delivery: seedMall?.delivery ?? null,
        url: item.link,
        source: "naver",
      });
      if (offers.length === 3) break;
    }
    const result: ShopData = { offers, image };
    cache.set(product.id, { at: Date.now(), data: result });
    return result;
  } catch {
    return empty;
  }
}
