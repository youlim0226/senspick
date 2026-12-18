import { PRODUCTS } from "./products";
import { budgetFromText, kindLabel } from "./relevance";
import { Filters, Occasion, occasionLabel } from "./types";

// 채팅에서 취향 키워드로 알아볼 말: 시드 상품의 취향(traits)
const TRAITS = [...new Set(PRODUCTS.flatMap((p) => p.traits))];

const OCCASION_STEP: Record<Occasion, string> = {
  생일: "생일에 받으면 좋아할 선물을 고르는 중이에요…",
  집들이: "집들이 분위기에 맞는 선물을 고르는 중이에요…",
  감사: "마음이 잘 전해질 선물을 고르는 중이에요…",
  응원: "힘이 되는 선물을 고르는 중이에요…",
  기타: "마음이 잘 전해질 선물을 고르는 중이에요…",
};

/** 추천을 기다리는 동안 차례로 보여줄 문구. 사용자가 고른 상황·관계·성별·예산과 채팅에 쓴 취향 키워드에 맞춰 만든다. */
export function loadingSteps(f: Filters, text = ""): string[] {
  const label = occasionLabel(f);
  const steps = [label ? `${label} 선물 취향을 정리하고 있어요…` : "취향을 정리하고 있어요…"];
  if (f.relation) steps.push(`${f.relation}에게 어울리는 선물을 찾는 중이에요…`);
  if (f.gender && f.gender !== "상관없음") steps.push(`${f.gender}분이 좋아할 만한 선물을 추리는 중이에요…`);
  const budget = f.budget ?? budgetFromText(text);
  if (budget) steps.push(`${budget} 가격대로 걸러 보는 중이에요…`);
  const kind = kindLabel(text);
  if (kind) steps.push(`${kind} 종류를 살펴보는 중이에요…`);
  const traits = TRAITS.filter((t) => text.includes(t)).slice(0, 2);
  if (traits.length) steps.push(`${traits.join("·")} 취향에 맞는 선물을 추리는 중이에요…`);
  if (f.occasion === "기타" && label !== "기타") steps.push(`${label}에 어울리는 선물을 고르는 중이에요…`);
  else if (f.occasion) steps.push(OCCASION_STEP[f.occasion]);
  steps.push("비교 포인트를 정리하고 있어요…");
  return steps;
}
