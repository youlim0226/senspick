import { PRODUCTS } from "./products";
import { BUDGETS, BudgetLabel, Gender, Occasion } from "./types";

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
const EDIBLE_RE = /먹을\s*(?:거|걸|것|꺼|게)|먹거리|먹는|음식|식품|간식|마실\s*(?:거|걸|것)/;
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

// "커피 말고", "디퓨저는 별로", "향초 싫어"처럼 그 단어를 뺀다고 한 경우
const NEGATE_AFTER_RE = /말고|싫|빼|제외|아닌|없|별로|안\s*(?:좋|땡|끌|받)|지양|피하|피해|원치|원하지/;

/**
 * "괄사나 립스틱 담요 지양"처럼 부정 표현 앞에 나열한 말들의 위치(구간).
 * 부정 표현 바로 앞 단어부터 거슬러 올라가며, "추천인데"처럼 서술어로 끝나는 말을 만나면 멈춘다.
 */
const NEGATE_SCAN_RE = new RegExp(NEGATE_AFTER_RE.source, "g");
const CLAUSE_END_RE = /(?:인데|는데|은데|이고|지만|해서|해줘|줘|요|다|면|니까|고|서|데|해|네|죠)$/;
const PARTICLE_RE = /(?:이나|이랑|하고|이며|랑|나|와|과|은|는|이|가|을|를|도|만)$/;
const STOP_WORDS = new Set(["선물", "추천", "남자", "여자", "친구", "상품", "제품", "종류", "스타일", "느낌", "그런", "이런", "너무"]);

function negatedTokens(text: string): { start: number; end: number; word: string }[] {
  const out: { start: number; end: number; word: string }[] = [];
  for (const m of text.matchAll(NEGATE_SCAN_RE)) {
    const clauseStart = Math.max(text.lastIndexOf(".", m.index!), text.lastIndexOf("!", m.index!), text.lastIndexOf("?", m.index!), text.lastIndexOf("\n", m.index!)) + 1;
    const before = text.slice(clauseStart, m.index);
    const toks = [...before.matchAll(/[^\s,]+/g)].map((t) => ({ raw: t[0], start: clauseStart + t.index! }));
    for (let k = toks.length - 1, n = 0; k >= 0 && n < 5; k--, n++) {
      const { raw, start } = toks[k];
      if (k < toks.length - 1 && CLAUSE_END_RE.test(raw)) break;
      const stripped = raw.replace(PARTICLE_RE, "");
      const word = stripped.length >= 2 ? stripped : raw;
      if (word.length < 2 || STOP_WORDS.has(word)) continue;
      out.push({ start, end: start + raw.length, word });
    }
  }
  return out;
}

/** text에서 w가 나온 자리들을 (긍정으로 쓴 곳, 부정으로 쓴 곳)으로 나눈다. 부정은 바로 뒤 같은 절에서 판단한다. */
function mentions(text: string, w: string) {
  let positive = false;
  let negative = false;
  const spans = negatedTokens(text);
  for (let i = text.indexOf(w); i >= 0; i = text.indexOf(w, i + w.length)) {
    if (spans.some((s) => i >= s.start && i < s.end)) {
      negative = true;
      continue;
    }
    const after = text.slice(i + w.length, i + w.length + 10).split(/[,.!?\n]/)[0];
    if (NEGATE_AFTER_RE.test(after)) negative = true;
    else positive = true;
  }
  return { positive, negative };
}

/** 요청한 종류가 있으면 그 종류에 맞는 상품 ID 집합, 말한 종류가 없거나 시드에 하나도 없으면 null */
export function relevantIds(text: string): Set<string> | null {
  const terms = new Set<string>();
  for (const group of KIND_GROUPS) {
    if (group.some((w) => mentions(text, w).positive)) group.forEach((w) => terms.add(w));
  }
  if (wantsEdible(text)) EDIBLE_TERMS.forEach((w) => terms.add(w));
  // 상품 이름에 나오는 말을 그대로 말한 경우("스탠리", "텀블러" …)
  for (const p of PRODUCTS) {
    for (const w of p.name.split(/\s+/)) {
      if (w.length >= 2 && !w.includes("선물") && !/\d/.test(w) && mentions(text, w).positive) terms.add(w);
    }
  }
  if (terms.size === 0) return null;
  const ids = PRODUCTS.filter((p) => [...terms].some((t) => haystack(p).includes(t))).map((p) => p.id);
  return ids.length > 0 ? new Set(ids) : null;
}

/** "커피 말고 차"처럼 유저가 빼 달라고 한 종류의 상품 ID 집합 (없으면 빈 집합) */
export function excludedIds(text: string): Set<string> {
  const bad = new Set<string>();
  const hit = (words: string[]) => {
    for (const p of PRODUCTS) if (words.some((w) => haystack(p).includes(w))) bad.add(p.id);
  };
  for (const group of KIND_GROUPS) {
    const negated = group.some((w) => mentions(text, w).negative && !mentions(text, w).positive);
    if (negated) hit(group.filter((w) => w.length >= 2)); // 한 글자 말(밤·빵·컵)은 다른 상품에도 걸려서 뺀다
  }
  for (const p of PRODUCTS) {
    for (const w of p.name.split(/\s+/)) {
      if (w.length >= 2 && !w.includes("선물") && !/\d/.test(w)) {
        const m = mentions(text, w);
        if (m.negative && !m.positive) bad.add(p.id);
      }
    }
  }
  // "괄사나 립스틱 담요 지양"처럼 말한 단어가 상품 이름·소개에 들어 있으면 그 상품을 뺀다
  for (const { word } of negatedTokens(text)) {
    for (const p of PRODUCTS) if (`${haystack(p)} ${p.short_name ?? ""}`.includes(word)) bad.add(p.id);
  }
  return bad;
}

/** 채팅에서 말한 상황 (예: "집들이 인기상품" → "집들이"). 칩보다 채팅에서 나중에 말한 것을 따른다. 없으면 null */
const OCCASION_WORDS: [Occasion, RegExp][] = [
  ["집들이", /집들이/],
  ["생일", /생일/],
  ["응원", /응원/],
  ["감사", /감사\s*(?:선물|인사|의\s*마음)|고마움/],
];
export function occasionFromText(text: string): Occasion | null {
  let found: { o: Occasion; at: number } | null = null;
  for (const [o, re] of OCCASION_WORDS) {
    const m = re.exec(text);
    if (!m) continue;
    const after = text.slice(m.index + m[0].length, m.index + m[0].length + 10).split(/[,.!?\n]/)[0];
    if (NEGATE_AFTER_RE.test(after)) continue; // "생일 말고"
    if (!found || m.index > found.at) found = { o, at: m.index };
  }
  return found?.o ?? null;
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
  const group = KIND_GROUPS.find((g) => g.some((w) => mentions(text, w).positive));
  if (group) return group[0];
  return wantsEdible(text) ? EDIBLE_LABEL : null;
}

/**
 * 채팅에서 말한 받는 사람의 성별 ("남자친구", "아빠", "와이프" …). 둘 다 나오거나("엄마 아빠") 없으면 null.
 * "형"·"딸"·"이모"는 "인형", "딸기", "이모티콘" 같은 말에 걸리므로 뒤에 조사·선물이 붙은 경우만 본다.
 */
const SUFFIX = "(?=\\s|$|[,.!?]|에게|한테|께|선물|생일|용|이|가|은|는|을|를|랑|이랑)";
const MALE_RE = new RegExp(
  `남자|남친|남편|신랑|아빠|아버지|아버님|시아버지|장인어른|할아버지|오빠|남동생|삼촌|형님|아들|(?:^|\\s)형${SUFFIX}`,
);
const FEMALE_RE = new RegExp(
  `여자|여친|아내|와이프|신부|엄마|어머니|어머님|시어머니|장모|할머니|언니|누나|여동생|고모|이모${SUFFIX}|딸${SUFFIX}`,
);
export function genderFromText(text: string): Exclude<Gender, "상관없음"> | null {
  const male = MALE_RE.test(text);
  const female = FEMALE_RE.test(text);
  if (male === female) return null;
  return male ? "남자" : "여자";
}
