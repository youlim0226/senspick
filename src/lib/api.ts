import { RecommendInput, RecommendResponse } from "./types";

export const REQUEST_TIMEOUT_MS = 30_000; // 서버 Gemini 제한(25초)보다 길어야 mock 대체 결과까지 받는다

/** 클라이언트 → /api/recommend. 오류·타임아웃·이상 응답은 모두 throw → 실패 UI로 연결 */
export async function fetchRecommend(
  input: RecommendInput,
): Promise<RecommendResponse> {
  const res = await fetch("/api/recommend", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`recommend failed: ${res.status}`);
  const data = (await res.json()) as RecommendResponse;
  if (!Array.isArray(data?.recommendations) || data.recommendations.length === 0) {
    throw new Error("invalid recommend response");
  }
  data.mode = res.headers.get("x-sensepick-mode") ?? undefined;
  return data;
}
