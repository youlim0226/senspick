export const OCCASIONS = ["생일", "집들이", "감사", "응원", "기타"] as const;
export const RELATIONS = ["친구", "가족", "연인", "직장동료"] as const;
export const GENDERS = ["남자", "여자", "상관없음"] as const; // 선물 받는 사람의 성별 (상관없음 = 성별을 가리지 않음)
export const BUDGETS = [
  { label: "2만원 이하", min: 0, max: 20000 },
  { label: "2~3만원", min: 20000, max: 30000 },
  { label: "3~5만원", min: 30000, max: 50000 },
  { label: "5만원 이상", min: 50000, max: Infinity },
] as const;

export type Occasion = (typeof OCCASIONS)[number];
export type Gender = (typeof GENDERS)[number];
export type Relation = (typeof RELATIONS)[number];
export type BudgetLabel = (typeof BUDGETS)[number]["label"];
export type Delivery = "일반 택배" | "빠른 배송";

export interface Mall {
  mall: string;
  price: number;
  /** 네이버 쇼핑 검색 결과는 배송 방식을 주지 않으므로 null일 수 있다 */
  delivery: Delivery | null;
  url: string;
  source?: "naver" | "seed";
}

export interface Product {
  id: string;
  name: string;
  short_name?: string; // 문장 안에서 쓰는 짧은 이름(선택). 없으면 name을 쓴다
  brand: string;
  emoji: string;
  tint: string; // 카드 배경 그라데이션 클래스
  occasions: Occasion[];
  relations: Relation[];
  traits: string[]; // 취향 키워드 (미니멀, 실용 …)
  avoid: string[]; // 비선호 조건 키워드 (향, 알레르기, 부피 …)
  /** 한쪽 성별에게만 어울리는 상품(립 제품·괄사처럼). 받는 사람이 다른 성별이면 후보에서 뺀다. 없으면 누구에게나 */
  for_gender?: "남자" | "여자";
  summary: string;
  productUrl?: string; // 상품 상세 주소(선택). 없으면 상품명으로 만든 네이버 쇼핑 검색 링크를 쓴다
  image_url?: string; // 직접 등록한 상품 이미지(public 기준 경로, 예: /products/p01.jpg). 있으면 네이버 검색 이미지보다 먼저 쓴다
  malls: Mall[];
}

export interface Filters {
  occasion: Occasion | null;
  /** 상황이 "기타"일 때 직접 적은 상황 (최대 20자) */
  occasion_note?: string;
  relation: Relation | null;
  gender: Gender | null;
  budget: BudgetLabel | null;
}

/** PRD 6. AI 출력 JSON 스키마 */
export interface Recommendation {
  product_id: string;
  reason_tag: string;
  one_line_pitch: string;
  delivery_note: string;
  comparison_point: string;
}

export interface RecommendResponse {
  summary_filters: Filters;
  recommendations: Recommendation[];
  messages: { warm: string; witty: string };
  /** 네이버 쇼핑 검색에서 가져온 실제 판매 상품 이미지 (상품 ID별) */
  images?: Record<string, string>;
  /** M2: 네이버 쇼핑 검색으로 가져온 제휴몰별 대표 가격·링크 (상품 ID별) */
  offers?: Record<string, Mall[]>;
  /** 클라이언트가 응답 헤더(x-sensepick-mode)에서 채우는 값: llm | mock | mock-fallback */
  mode?: string;
  /** 추천이 비었을 때, 채팅에서 말한 상황(예: "집들이")에 맞는 상품이 더 없어서인 경우 그 상황 이름 */
  empty_for?: string;
  /** 예산에 정확히 맞는 상품이 없어 가장 가까운 가격대의 비슷한 상품으로 대신 추천했는지 */
  relaxed?: boolean;
  /**
   * relaxed일 때 안내 문구용. budget: 맞는 상품이 없던 예산(없으면 null), kind: 요청한 상품 종류(있으면),
   * same_kind: 같은 종류의 다른 가격대 상품인지(true), 종류 자체가 없어 비슷한 상품으로 대신한 건지(false)
   */
  relaxed_for?: { budget: string | null; kind: string | null; same_kind: boolean };
}

export interface RecommendInput {
  filters: Filters;
  text: string; // 최대 300자
  candidate_ids?: string[];
  /** 이미 보여준 상품 ID. "취향 더 말하기"로 상품을 더 추가할 때 이 상품들은 빼고 고른다 */
  exclude_ids?: string[];
  /** 지금 라운드에 이미 보여준 상품 수(없으면 exclude_ids 개수). 한 라운드는 최대 5개라, 5개를 다 보여준 뒤 채팅을 이어가면 0으로 보내 새 라운드를 연다 */
  round_shown?: number;
  /** 서버가 채우는 값(클라이언트 입력은 무시): 예산에 맞는 상품이 없어 비슷한 가격대 후보로 대신하는 경우 */
  relaxed?: boolean;
  /** 서버가 채우는 값: 칩과 채팅에서 읽은 받는 사람의 성별 (채팅에서 말한 것이 우선, 모르면 null) */
  recipient_gender?: Exclude<Gender, "상관없음"> | null;
}

export const MAX_OCCASION_NOTE = 20;

/** 화면·문구에 쓰는 상황 이름. "기타"면 직접 적은 말을 쓴다. */
export function occasionLabel(f: Pick<Filters, "occasion" | "occasion_note">): string | null {
  if (!f.occasion) return null;
  return f.occasion === "기타" ? f.occasion_note?.trim() || "기타" : f.occasion;
}
