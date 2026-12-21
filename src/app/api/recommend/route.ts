import { NextResponse } from "next/server";
import { llmEnabled, recommendWithLLM } from "@/lib/llm";
import { mockRecommend } from "@/lib/mockRecommend";
import { fetchShopData } from "@/lib/naver";
import { PRODUCTS, budgetRange, getProduct, lowestPrice } from "@/lib/products";
import { budgetFromText, excludedIds, genderFromText, kindLabel, occasionFromText, relevantIds } from "@/lib/relevance";
import { clientIp, rateLimited } from "@/lib/rateLimit";
import {
  BUDGETS,
  Filters,
  GENDERS,
  MAX_OCCASION_NOTE,
  OCCASIONS,
  RELATIONS,
  RecommendInput,
} from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const MAX_TEXT = 300;
const MAX_RECOMMEND = 5; // 추천 상품은 화면에 최대 5개

const pick = <T extends string>(v: unknown, allowed: readonly T[]): T | null =>
  typeof v === "string" && (allowed as readonly string[]).includes(v) ? (v as T) : null;

function parseInput(body: unknown): RecommendInput | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const f = (b.filters ?? {}) as Record<string, unknown>;
  const filters: Filters = {
    occasion: pick(f.occasion, OCCASIONS),
    occasion_note: typeof f.occasion_note === "string" ? f.occasion_note.trim().slice(0, MAX_OCCASION_NOTE) : "",
    relation: pick(f.relation, RELATIONS),
    gender: pick(f.gender, GENDERS),
    budget: pick(f.budget, BUDGETS.map((x) => x.label)),
  };
  const text = (typeof b.text === "string" ? b.text : "").trim().slice(0, MAX_TEXT);
  const candidate_ids = Array.isArray(b.candidate_ids)
    ? b.candidate_ids.filter((x): x is string => typeof x === "string" && !!getProduct(x))
    : undefined;
  const exclude_ids = Array.isArray(b.exclude_ids)
    ? b.exclude_ids.filter((x): x is string => typeof x === "string" && !!getProduct(x))
    : undefined;
  const round_shown =
    typeof b.round_shown === "number" && Number.isInteger(b.round_shown) && b.round_shown >= 0
      ? b.round_shown
      : undefined;
  return { filters, text, candidate_ids, exclude_ids, round_shown };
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
  // 요청한 상품 종류(예: 디저트)가 있으면 그 종류만 후보로 쓴다. 예산을 안 골랐어도 "5만원짜리"처럼 말했으면 읽는다.
  const budget = input.filters.budget ?? budgetFromText(input.text);
  const excluded = new Set(input.exclude_ids ?? []);
  // 한 라운드에 이미 보여준 상품까지 합쳐 최대 5개. 5개를 다 보여준 뒤 이어서 말하면 새 라운드로 다시 최대 5개
  const room = MAX_RECOMMEND - Math.min(input.round_shown ?? excluded.size, excluded.size);
  const kind = relevantIds(input.text);
  const unwanted = excludedIds(input.text); // "커피 말고"처럼 빼 달라고 한 종류
  // 받는 사람의 성별: 채팅에서 "남자친구", "아빠"처럼 말했으면 칩보다 우선한다.
  // 한쪽 성별용 상품(립 제품·괄사 등)은 다른 성별에게 추천하지 않는다 (AI·mock 공통, 프롬프트에만 맡기지 않는다)
  const chipGender = input.filters.gender === "상관없음" ? null : input.filters.gender;
  const gender = genderFromText(input.text) ?? chipGender;
  const fitsGender = (id: string) => {
    const only = getProduct(id)!.for_gender;
    return !gender || !only || only === gender;
  };
  const all = (input.candidate_ids ?? PRODUCTS.map((p) => p.id)).filter(
    (id) => (!kind || kind.has(id)) && !unwanted.has(id) && fitsGender(id),
  );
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
      // 해당 가격대 상품이 없다 → 같은 종류 중 예산보다 싼 것을 먼저, 그다음 가까운 가격대 순으로 대신 추천한다
      relaxed = true;
      const rank = (id: string) => (lowestPrice(getProduct(id)!) >= max ? 1e9 : 0) + gap(id);
      pool = [...pool].sort((a, b) => rank(a) - rank(b)).slice(0, 4);
    }
  }
  // 고른 상황·관계 칩에 맞는 상품을 먼저 쓴다. 단 그러면 후보가 3개 아래로 줄 때는 좁히지 않는다.
  const narrow = (pred: (p: NonNullable<ReturnType<typeof getProduct>>) => boolean) => {
    const next = pool.filter((id) => pred(getProduct(id)!));
    if (next.length >= 3) pool = next;
  };
  const { occasion, relation } = input.filters;
  // 채팅에서 "집들이 인기상품"처럼 상황을 직접 말했으면 칩보다 우선하고, 그 상황에 맞는 상품만 쓴다(적어도 억지로 채우지 않는다)
  const saidOccasion = occasionFromText(input.text);
  if (saidOccasion) {
    pool = pool.filter((id) => getProduct(id)!.occasions.includes(saidOccasion));
  } else if (occasion && occasion !== "기타") narrow((p) => p.occasions.includes(occasion));
  if (relation) narrow((p) => p.relations.includes(relation));
  if (pool.length === 0 || room <= 0) {
    // 더 보여줄 상품이 없다 (화면에서 안내 문구를 보여준다)
    return NextResponse.json(
      {
        summary_filters: input.filters,
        recommendations: [],
        messages: { warm: "", witty: "" },
        ...(saidOccasion && !budget ? { empty_for: saidOccasion } : {}),
      },
      { headers: { "x-sensepick-mode": "empty" } },
    );
  }
  input.candidate_ids = pool;
  input.relaxed = relaxed;
  input.recipient_gender = gender;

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

    result.recommendations = result.recommendations.slice(0, room);

    // 추천된 상품별 제휴몰 대표 가격·링크 (네이버 쇼핑 검색, 실패 시 빈 배열 → 시드 정보 사용)
    const entries = await Promise.all(
      result.recommendations.map(async (rec) => {
        const p = getProduct(rec.product_id)!;
        return [rec.product_id, await fetchShopData(p)] as const;
      }),
    );
    if (relaxed) {
      result.relaxed = true;
      const said = input.filters.budget ? null : input.text.match(/\d+(?:\.\d+)?\s*만\s*원/)?.[0].replace(/\s+/g, "");
      result.relaxed_for = { budget: said ?? budget!, kind: kindLabel(input.text), same_kind: true };
    }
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
