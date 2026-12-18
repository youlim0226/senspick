import { Occasion, Product } from "./types";

const WARM: Record<Occasion, (n: string) => string> = {
  생일: (n) => `생일 축하해요! 올 한 해도 좋은 일만 가득하길 바라며 ${n} 골랐어요.`,
  집들이: (n) => `새 집 정말 축하해요! 오래오래 편안한 공간이 되길 바라며 ${n} 준비했어요.`,
  "감사": (n) => `늘 감사한 마음을 작게나마 전해요. ${n}, 잘 쓰시면 좋겠어요.`,
  응원: (n) => `요즘 정말 수고 많죠. 작은 힘이 되길 바라며 ${n} 보내요. 항상 응원해요!`,
  기타: (n) => `마음을 담아 ${n} 골랐어요. 받는 분이 기뻐하면 좋겠어요.`,
};

const WITTY: Record<Occasion, (n: string) => string> = {
  생일: (n) => `나이는 숫자, 선물은 현실. ${n} 들고 왔으니 올해도 힙하게 보내요.`,
  집들이: (n) => `집들이 빈손은 없다길래 ${n} 들고 왔어요. 이 집 분위기 담당은 이제 이 친구예요.`,
  "감사": (n) => `말로만 고맙다고 하기엔 아쉬워서 ${n} 준비했어요. 부담은 내려놓고 마음만 받아주세요.`,
  응원: (n) => `당신의 앞날을 응원하며 ${n} 보냅니다. 오늘 하루는 이걸로 버텨봐요.`,
  기타: (n) => `이유는 따로 없고, 그냥 ${n} 보내고 싶었어요. 부담 말고 받아줘요.`,
};

// 짧게: 선물과 함께 건네기 좋은 한마디(상품명 없이)
const SHORT: Record<Occasion, string> = {
  생일: "생일 축하해요! 오늘 하루 행복하길 바라요.",
  집들이: "집들이 축하해요! 오래오래 편안하길 바라요.",
  "감사": "늘 고마워요. 작은 마음이에요.",
  응원: "요즘 수고 많아요. 늘 응원해요!",
  기타: "작은 마음이에요. 기쁘게 받아줘요.",
};

export function makeMessages(product: Product, occasion: Occasion | null) {
  const o: Occasion = occasion ?? "감사";
  return { warm: WARM[o](product.name), witty: WITTY[o](product.name), short: SHORT[o] };
}
