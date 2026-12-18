import { NextResponse } from "next/server";
import { pickFallback, pickWithLLM } from "@/lib/comparePick";
import { getProduct } from "@/lib/products";
import { clientIp, rateLimited } from "@/lib/rateLimit";
import { BUDGETS, Filters, GENDERS, MAX_OCCASION_NOTE, OCCASIONS, Product, RELATIONS } from "@/lib/types";

export const maxDuration = 30;

const pick = <T extends string>(v: unknown, allowed: readonly T[]): T | null =>
  typeof v === "string" && (allowed as readonly string[]).includes(v) ? (v as T) : null;

/** 비교 보드에 담은 상품 중 채팅 취향에 가장 가까운 하나를 골라 한 줄로 알려준다 */
export async function POST(req: Request) {
  if (rateLimited(`compare-pick:${clientIp(req)}`, 30, 60_000)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  const ids = Array.isArray(body.product_ids) ? body.product_ids.filter((x): x is string => typeof x === "string") : [];
  const products = [...new Set(ids)].slice(0, 4).map(getProduct).filter((p): p is Product => !!p);
  if (products.length < 2) return NextResponse.json({ error: "invalid_input" }, { status: 400 });

  const f = (body.filters ?? {}) as Record<string, unknown>;
  const filters: Filters = {
    occasion: pick(f.occasion, OCCASIONS),
    occasion_note: typeof f.occasion_note === "string" ? f.occasion_note.trim().slice(0, MAX_OCCASION_NOTE) : "",
    relation: pick(f.relation, RELATIONS),
    gender: pick(f.gender, GENDERS),
    budget: pick(f.budget, BUDGETS.map((b) => b.label)),
  };
  const text = (typeof body.text === "string" ? body.text : "").trim().slice(0, 300);

  try {
    return NextResponse.json(await pickWithLLM(products, filters, text));
  } catch (err) {
    console.error("[compare-pick] claude failed, falling back:", err instanceof Error ? err.message : err);
    return NextResponse.json(pickFallback(products, text));
  }
}
