import { NextResponse } from "next/server";
import { getProduct } from "@/lib/products";
import { clientIp, rateLimited } from "@/lib/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_TEXT = 200;
const REASONS = ["taste", "compare", "budget"];

/** 추천 피드백: DB 없이 한 줄 JSON으로 서버 로그에 남긴다 (Vercel 로그에서 senspick_feedback 검색) */
export async function POST(req: Request) {
  if (rateLimited(`feedback:${clientIp(req)}`, 10, 60_000)) {
    return new NextResponse(null, { status: 429 });
  }
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return new NextResponse(null, { status: 400 });
  }

  const text = typeof b.text === "string" ? b.text.trim().slice(0, MAX_TEXT) : "";
  const reasons = Array.isArray(b.reasons)
    ? [...new Set(b.reasons.filter((x): x is string => typeof x === "string" && REASONS.includes(x)))]
    : [];
  const ids = Array.isArray(b.product_ids)
    ? b.product_ids.filter((x): x is string => typeof x === "string" && !!getProduct(x)).slice(0, 4)
    : [];
  const ok =
    (b.helpful === true || b.helpful === false) &&
    ids.length >= 2 &&
    typeof b.session_id === "string" &&
    /^[a-z0-9]{1,16}$/i.test(b.session_id);
  if (!ok) return new NextResponse(null, { status: 400 });

  console.log(
    JSON.stringify({
      tag: "senspick_feedback",
      at: new Date().toISOString(),
      session_id: b.session_id,
      helpful: b.helpful,
      reasons,
      product_ids: ids,
      text,
    }),
  );
  return new NextResponse(null, { status: 204 });
}
