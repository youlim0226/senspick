export { cn } from "cn"

/** 마지막 글자에 받침이 있는지 (한글·숫자·일부 영문). 은/는·을/를 고르기용 */
export function hasBatchim(word: string) {
  const ch = word.trim().slice(-1);
  const code = ch.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) return (code - 0xac00) % 28 !== 0;
  if (/[0-9]/.test(ch)) return "013678".includes(ch);
  return /[lmnr]/i.test(ch); // 엘·엠·엔·알
}

/** 목적격 조사를 붙인다: "머그잔" → "머그잔을", "디퓨저" → "디퓨저를" */
export const withEulReul = (word: string) => `${word}${hasBatchim(word) ? "을" : "를"}`;
