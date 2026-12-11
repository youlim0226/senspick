import { NextResponse } from "next/server";
import { getProduct } from "@/lib/products";
import { clientIp, rateLimited } from "@/lib/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** 아웃링크 클릭 로그: DB 없이 한 줄 JSON으로 서버 로그에 남긴다 (Vercel 로그에서 sensepick_click 검색) */
export async function POST(req: Request) {
  if (rateLimited(`track:${clientIp(req)}`, 60, 60_000)) {
    return new NextResponse(null, { status: 429 });
  }
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return new NextResponse(null, { status: 400 });
  }

  const ok =
    b.event === "outlink_click" &&
    typeof b.product_id === "string" &&
    !!getProduct(b.product_id) &&
    typeof b.mall === "string" &&
    b.mall.length > 0 &&
    b.mall.length <= 40 &&
    (b.source === "naver" || b.source === "seed") &&
    typeof b.session_id === "string" &&
    /^[a-z0-9]{1,16}$/i.test(b.session_id);
  if (!ok) return new NextResponse(null, { status: 400 });

  console.log(
    JSON.stringify({
      tag: "sensepick_click",
      at: new Date().toISOString(),
      session_id: b.session_id,
      product_id: b.product_id,
      mall: b.mall,
      source: b.source,
    }),
  );
  return new NextResponse(null, { status: 204 });
}
