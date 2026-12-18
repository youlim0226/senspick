import { Filters, Occasion } from "./types";

const OCCASION_STEP: Record<Occasion, string> = {
  생일: "생일에 받으면 좋아할 선물을 고르는 중이에요…",
  집들이: "집들이 분위기에 맞는 선물을 고르는 중이에요…",
  감사: "마음이 잘 전해질 선물을 고르는 중이에요…",
  응원: "힘이 되는 선물을 고르는 중이에요…",
};

/** 추천을 기다리는 동안 차례로 보여줄 문구. 사용자가 고른 상황·관계·성별·예산에 맞춰 만든다. */
export function loadingSteps(f: Filters): string[] {
  const steps = [f.occasion ? `${f.occasion} 선물 취향을 정리하고 있어요…` : "취향을 정리하고 있어요…"];
  if (f.relation) steps.push(`${f.relation}에게 어울리는 선물을 찾는 중이에요…`);
  if (f.gender) steps.push(`${f.gender}분이 좋아할 만한 선물을 추리는 중이에요…`);
  if (f.budget) steps.push(`${f.budget} 가격대로 걸러 보는 중이에요…`);
  if (f.occasion) steps.push(OCCASION_STEP[f.occasion]);
  steps.push("비교 포인트를 정리하고 있어요…");
  return steps;
}
