import { PRODUCTS, hasFastDelivery, lowestPrice, won, budgetRange } from "./products";
import { makeMessages } from "./messages";
import {
  Product,
  RecommendInput,
  RecommendResponse,
  Recommendation,
} from "./types";

/**
 * M1 더미 추천 엔진. PRD 6번 JSON 스키마와 동일한 형태로 응답한다.
 * M2에서 이 함수를 /api/recommend 호출로 교체한다.
 */

export const ERROR_TRIGGER = "오류테스트";
const failedOnce = new Set<string>();

const NEGATION = ["싫", "빼", "말고", "없", "알레르기", "못 ", "안 "];

/** 유저가 명시한 비선호 조건(향·알레르기·부피 등) 위반 여부 */
export function violatesAvoid(p: Product, text: string) {
  return p.avoid.some((kw) => {
    const idx = text.indexOf(kw);
    if (idx < 0) return false;
    const around = text.slice(Math.max(0, idx - 8), idx + kw.length + 8);
    return NEGATION.some((n) => around.includes(n));
  });
}

function score(p: Product, input: RecommendInput) {
  const { occasion, relation, budget } = input.filters;
  let s = 0;
  if (occasion && p.occasions.includes(occasion)) s += 3;
  if (relation && p.relations.includes(relation)) s += 2;
  if (budget) {
    const { min, max } = budgetRange(budget);
    const price = lowestPrice(p);
    if (price >= min && price < max) s += 3;
    else if (price >= min * 0.8 && price < max * 1.2) s += 1;
  }
  for (const t of p.traits) if (input.text.includes(t)) s += 2;
  // 채팅에 쓴 단어가 상품명·브랜드·소개에 들어 있으면 가중치를 크게 준다 ("텀블러", "디퓨저" 같은 종류 요청)
  const haystack = `${p.name} ${p.brand} ${p.summary}`;
  for (const w of input.text.split(/[\s,.!?]+/)) {
    if (w.length >= 2 && haystack.includes(w)) s += 6;
  }
  if (/저렴|싸|가성비/.test(input.text)) s += (60000 - lowestPrice(p)) / 20000;
  if (/빠른|급해|당일/.test(input.text) && hasFastDelivery(p)) s += 2;
  return s;
}

export function deliveryNote(p: Product) {
  return hasFastDelivery(p)
    ? "빠른 배송 가능 (제휴몰 기준)"
    : "일반 택배 2~3일 소요 (제휴몰 기준)";
}

function reasonTag(p: Product, input: RecommendInput) {
  const hit = p.traits.find((t) => input.text.includes(t));
  if (hit) return `#${hit} 취향 저격`;
  if (input.filters.occasion && p.occasions.includes(input.filters.occasion))
    return `#${input.filters.occasion} 단골`;
  return `#${p.traits[0]}`;
}

const TRAIT_LINE: Record<string, string> = {
  미니멀: "군더더기 없이 깔끔해서 취향을 덜 타요",
  인테리어: "공간 분위기를 바꿔줘서 집들이에 잘 어울려요",
  실용: "실용성이 높아서 받자마자 바로 쓸 수 있어요",
  감성: "패키징이 예뻐서 선물 느낌이 확실해요",
  커피: "커피 취향을 가볍게 챙겨줄 수 있어요",
  사무실: "사무실에서 매일 쓰기 좋아요",
  건강: "부담 없이 챙겨주는 마음이 전해져요",
  간식: "가볍게 나눠 먹기 좋아요",
  힐링: "하루 끝에 쉬어가는 시간을 선물해요",
  향기: "향으로 기분 전환을 시켜줘요",
  요리: "요리하는 즐거움을 선물해요",
  미식: "먹는 즐거움이 있는 센스 있는 선택이에요",
  식물: "초록빛으로 공간에 생기를 더해줘요",
  달콤: "달콤해서 받는 순간 기분이 좋아져요",
  정성: "정성이 담겨 마음이 잘 전해져요",
  플라워: "작은 꽃으로 마음을 전하기 좋아요",
  재미: "다 같이 즐길 수 있어 분위기가 살아요",
  친목: "함께 어울리며 가까워지기 좋아요",
  게임: "함께 놀면서 추억이 쌓여요",
  파티: "자리를 특별하게 만들어줘요",
};

/** 다른 후보와 구별되는 이 상품만의 결정적 장점 1줄 (단독으로 읽혀도 말이 되게) */
function comparisonPoint(p: Product, usedTraits: Set<string>) {
  const trait =
    p.traits.find((t) => TRAIT_LINE[t] && !usedTraits.has(t)) ??
    p.traits.find((t) => TRAIT_LINE[t]);
  if (trait) usedTraits.add(trait);
  return trait ? TRAIT_LINE[trait] : "무난하게 사랑받는 선택이에요";
}

export async function mockRecommend(
  input: RecommendInput,
): Promise<RecommendResponse> {
  await new Promise((r) => setTimeout(r, 700));

  // 실패 처리 UI 확인용: 첫 시도만 실패하고 재시도하면 성공
  if (input.text.includes(ERROR_TRIGGER) && !failedOnce.has(input.text)) {
    failedOnce.add(input.text);
    throw new Error("mock failure");
  }

  const ranked = PRODUCTS.filter((p) => !input.candidate_ids || input.candidate_ids.includes(p.id))
    .filter((p) => !violatesAvoid(p, input.text))
    .map((p) => ({ p, s: score(p, input) }))
    .sort((a, b) => b.s - a.s || a.p.id.localeCompare(b.p.id));

  // 추천 결과는 4~5개 (유효 후보가 부족하면 3개)
  const pickCount = Math.min(5, Math.max(4, ranked.filter((r) => r.s >= 5).length), ranked.length);
  const picks = ranked.slice(0, pickCount).map((r) => r.p);
  const top = picks[0];
  const usedTraits = new Set<string>();

  const recommendations: Recommendation[] = picks.map((p) => ({
    product_id: p.id,
    reason_tag: reasonTag(p, input),
    one_line_pitch: p.summary,
    delivery_note: deliveryNote(p),
    comparison_point: comparisonPoint(p, usedTraits),
  }));

  return {
    summary_filters: input.filters,
    recommendations,
    messages: makeMessages(top, input.filters.occasion),
  };
}
