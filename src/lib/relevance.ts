import { PRODUCTS } from "./products";
import { BUDGETS, BudgetLabel } from "./types";

/**
 * 유저가 말한 "상품 종류"(디저트, 커피 …)에 맞는 상품만 골라낸다.
 * 예산·상황 같은 보조 기준보다 먼저 적용해서, 요청과 상관없는 상품이 빈자리를 채우지 않게 한다.
 */

// 대표어 → 같은 종류로 보는 말들 (시드 상품의 이름·소개에 들어 있는 말)
const KIND_GROUPS: string[][] = [
  ["디저트", "쿠키", "슈톨렌", "케이크", "초콜릿", "마카롱", "과자", "빵"],
  ["커피", "드립백", "원두"],
  ["디퓨저", "캔들", "향초", "방향제"],
  ["핸드크림", "크림", "립밤", "밤"],
  ["텀블러", "물병", "보틀"],
  ["식물", "화분", "플랜트"],
  ["꽃", "플라워", "꽃다발"],
  ["견과", "견과류", "너트"],
  ["비타민", "영양제"],
  ["머그", "머그잔", "컵"],
  ["접시", "그릇", "식기"],
  ["수건", "타월"],
  ["가습기"],
  ["무드등", "조명", "램프"],
  ["목도리", "머플러"],
];

// "먹을 걸로", "음식", "간식"처럼 종류를 뭉뚱그려 말한 경우: 먹거나 마시는 상품 전체를 한 종류로 본다.
// 단 "먹을 건 말고"처럼 뺀다고 한 경우는 제외한다.
const EDIBLE_RE = /먹을\s*(?:거|걸|것|꺼|게)|먹거리|먹는|음식|식품|간식|디저트|마실\s*(?:거|걸|것)/;
const EDIBLE_TERMS = ["커피", "드립백", "올리브", "오일", "견과", "쿠키", "슈톨렌", "디저트", "비타민", "간식", "초콜릿", "과자", "빵", "케이크"];
const EDIBLE_LABEL = "먹거리";
const EXCLUDE_RE = /말고|싫|빼|제외|아닌|없/;

function wantsEdible(text: string) {
  const m = EDIBLE_RE.exec(text);
  if (!m) return false;
  // "먹을 거 말고"처럼 바로 뒤에서 뺀다고 한 경우만 제외 ("향수 말고 먹을 걸로"의 앞쪽 "말고"는 상관없음)
  const after = text.slice(m.index + m[0].length, m.index + m[0].length + 8);
  return !EXCLUDE_RE.test(after);
}

const haystack = (p: (typeof PRODUCTS)[number]) => `${p.name} ${p.brand} ${p.summary}`;

/** 요청한 종류가 있으면 그 종류에 맞는 상품 ID 집합, 말한 종류가 없거나 시드에 하나도 없으면 null */
export function relevantIds(text: string): Set<string> | null {
  const terms = new Set<string>();
  for (const group of KIND_GROUPS) {
    if (group.some((w) => text.includes(w))) group.forEach((w) => terms.add(w));
  }
  if (wantsEdible(text)) EDIBLE_TERMS.forEach((w) => terms.add(w));
  // 상품 이름에 나오는 말을 그대로 말한 경우("스탠리", "텀블러" …)
  for (const p of PRODUCTS) {
    for (const w of p.name.split(/\s+/)) {
      if (w.length >= 2 && !w.includes("선물") && !/\d/.test(w) && text.includes(w)) terms.add(w);
    }
  }
  if (terms.size === 0) return null;
  const ids = PRODUCTS.filter((p) => [...terms].some((t) => haystack(p).includes(t))).map((p) => p.id);
  return ids.length > 0 ? new Set(ids) : null;
}

/** 예산 칩을 안 골랐어도 "5만원짜리"처럼 말했으면 가격대를 읽는다 ("~5만원" 칩 기준: 3만 초과~5만 이하) */
export function budgetFromText(text: string): BudgetLabel | null {
  const m = text.match(/(\d+(?:\.\d+)?)\s*만\s*원/);
  if (!m) return null;
  const won = Number(m[1]) * 10000;
  if (!(won > 0)) return null;
  const b = BUDGETS.find((x) => won > x.min && won <= x.max) ?? BUDGETS[BUDGETS.length - 1];
  return b.label;
}

/** 안내 문구에 쓸 대표 종류 이름 (예: "디저트"). 말한 종류가 없으면 null */
export function kindLabel(text: string): string | null {
  const group = KIND_GROUPS.find((g) => g.some((w) => text.includes(w)));
  if (group) return group[0];
  return wantsEdible(text) ? EDIBLE_LABEL : null;
}
