import { NextResponse } from "next/server";
import { llmEnabled, recommendWithLLM } from "@/lib/llm";
import { mockRecommend } from "@/lib/mockRecommend";
import { fetchShopData } from "@/lib/naver";
import { PRODUCTS, budgetRange, getProduct, lowestPrice } from "@/lib/products";
import { clientIp, rateLimited } from "@/lib/rateLimit";
import {
  BUDGETS,
  Filters,
  OCCASIONS,
  RELATIONS,
  RecommendInput,
} from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const MAX_TEXT = 300;

const pick = <T extends string>(v: unknown, allowed: readonly T[]): T | null =>
  typeof v === "string" && (allowed as readonly string[]).includes(v) ? (v as T) : null;

function parseInput(body: unknown): RecommendInput | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const f = (b.filters ?? {}) as Record<string, unknown>;
  const filters: Filters = {
    occasion: pick(f.occasion, OCCASIONS),
    relation: pick(f.relation, RELATIONS),
    budget: pick(f.budget, BUDGETS.map((x) => x.label)),
  };
  const text = (typeof b.text === "string" ? b.text : "").trim().slice(0, MAX_TEXT);
  const candidate_ids = Array.isArray(b.candidate_ids)
    ? b.candidate_ids.filter((x): x is string => typeof x === "string" && !!getProduct(x))
    : undefined;
  const exclude_ids = Array.isArray(b.exclude_ids)
    ? b.exclude_ids.filter((x): x is string => typeof x === "string" && !!getProduct(x))
    : undefined;
  return { filters, text, candidate_ids, exclude_ids };
}

export async function POST(req: Request) {
  if (rateLimited(`recommend:${clientIp(req)}`, 20, 60_000)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }
  let input: RecommendInput | null;
  try {
    input = parseInput(await req.json());
  } catch {
    input = null;
  }
  if (!input) return NextResponse.json({ error: "invalid_input" }, { status: 400 });

  // 예산을 고르면 실제 최저가가 그 구간에 드는 상품만 후보로 쓴다 (AI·mock 공통, 프롬프트에만 맡기지 않는다)
  // 이미 보여준 상품(exclude_ids)은 뺀다. 조건에 맞는 상품이 적으면 적은 개수만 추천한다.
  const { budget } = input.filters;
  const excluded = new Set(input.exclude_ids ?? []);
  const all = input.candidate_ids ?? PRODUCTS.map((p) => p.id);
  let pool = all.filter((id) => !excluded.has(id));
  let relaxed = false;
  if (budget) {
    const { min, max } = budgetRange(budget);
    // 0이면 예산 안, 아니면 예산 구간에서 얼마나 벗어났는지
    const gap = (id: string) => {
      const price = lowestPrice(getProduct(id)!);
      return price < min ? min - price : price >= max ? price - max + 1 : 0;
    };
    if (all.some((id) => gap(id) === 0)) {
      pool = pool.filter((id) => gap(id) === 0);
    } else {
      // 해당 가격대 상품이 없다 → 가장 가까운 가격대의 비슷한 상품으로 대신 추천한다
      relaxed = true;
      pool = [...pool].sort((a, b) => gap(a) - gap(b)).slice(0, 4);
    }
  }
  if (pool.length === 0) {
    // 더 보여줄 상품이 없다 (화면에서 안내 문구를 보여준다)
    return NextResponse.json(
      { summary_filters: input.filters, recommendations: [], messages: { warm: "", witty: "" } },
      { headers: { "x-sensepick-mode": "empty" } },
    );
  }
  input.candidate_ids = pool;
  input.relaxed = relaxed;

  try {
    // Anthropic 키가 있으면 AI 추천, 키가 없거나 호출이 실패하면 mock 결과로 대체한다.
    let mode: "llm" | "mock" | "mock-fallback" = "mock";
    let result;
    if (llmEnabled()) {
      try {
        result = await recommendWithLLM(input);
        mode = "llm";
      } catch (err) {
        console.error("[recommend] claude failed, falling back to mock:", err instanceof Error ? err.message : err);
        result = await mockRecommend(input);
        mode = "mock-fallback";
      }
    } else {
      result = await mockRecommend(input);
    }

    // 추천된 상품별 제휴몰 대표 가격·링크 (네이버 쇼핑 검색, 실패 시 빈 배열 → 시드 정보 사용)
    const entries = await Promise.all(
      result.recommendations.map(async (rec) => {
        const p = getProduct(rec.product_id)!;
        return [rec.product_id, await fetchShopData(p)] as const;
      }),
    );
    if (relaxed) result.relaxed = true;
    result.offers = Object.fromEntries(
      entries.filter(([, d]) => d.offers.length > 0).map(([id, d]) => [id, d.offers]),
    );
    result.images = Object.fromEntries(
      entries.filter(([, d]) => d.image).map(([id, d]) => [id, d.image as string]),
    );

    return NextResponse.json(result, {
      headers: { "x-sensepick-mode": mode },
    });
  } catch (err) {
    console.error("[recommend] failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "recommend_failed" }, { status: 502 });
  }
}
