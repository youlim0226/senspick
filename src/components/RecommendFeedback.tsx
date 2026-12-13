"use client";

import { ThumbsDownIcon, ThumbsUpIcon } from "lucide-react";
import { useState } from "react";
import Chip from "./Chip";

export const MAX_FEEDBACK = 200;

export type FeedbackChoice = "helpful" | "unhelpful";

const PLACEHOLDER: Record<FeedbackChoice, string> = {
  helpful: "예) 비교가 한눈에 보여서 좋았어요",
  unhelpful: "예) 취향이 뻔해요",
};

/**
 * "이 추천이 선물 고르는 데 도움이 됐나요?" 피드백.
 * 도움됐어요/아쉬워요 중 하나를 고르면 아래에 의견 입력창(0/200자)과 보내기 버튼이 펼쳐진다.
 * 의견은 비워 둔 채로도 보낼 수 있다.
 */
export default function RecommendFeedback({
  onSubmit,
  defaultChoice = null,
  defaultText = "",
  defaultSent = false,
}: {
  onSubmit?: (choice: FeedbackChoice, text: string) => void;
  /** 스토리·테스트에서 상태를 미리 정할 때만 쓴다 */
  defaultChoice?: FeedbackChoice | null;
  defaultText?: string;
  defaultSent?: boolean;
}) {
  const [choice, setChoice] = useState<FeedbackChoice | null>(defaultChoice);
  const [text, setText] = useState(defaultText);
  const [sent, setSent] = useState(defaultSent);

  if (sent) {
    return (
      <section className="rounded-[var(--ds-radius-xl)] bg-surface px-5 py-5 text-center" aria-live="polite">
        <p className="text-body-md font-bold">의견 고마워요</p>
        <p className="mt-1 text-body-sm text-ink-500">더 센스 있는 추천에 반영할게요.</p>
      </section>
    );
  }

  
  return (
    <section className="rounded-[var(--ds-radius-xl)] bg-surface px-5 py-5">
      <p className="text-body-md font-bold">이 추천이 선물 고르는 데 도움이 됐나요?</p>
      <div className="mt-3 flex gap-2">
        <Chip label="도움됐어요" icon={<ThumbsUpIcon className="size-4" aria-hidden="true" />} active={choice === "helpful"} onClick={() => setChoice("helpful")} />
        <Chip label="아쉬워요" icon={<ThumbsDownIcon className="size-4" aria-hidden="true" />} active={choice === "unhelpful"} onClick={() => setChoice("unhelpful")} />
      </div>

      {choice && (
        <form
          className="mt-4 animate-fadeIn"
          onSubmit={(e) => {
            e.preventDefault();
            if (!choice) return;
            onSubmit?.(choice, text.trim());
            setSent(true);
          }}
        >
          <textarea
            value={text}
            maxLength={MAX_FEEDBACK}
            onChange={(e) => setText(e.target.value)}
            placeholder={PLACEHOLDER[choice]}
            rows={3}
            aria-label="추천에 대한 의견"
            className="block w-full resize-none rounded-[var(--ds-radius-lg)] border border-line bg-white px-4 py-3 text-body-md outline-none transition placeholder:text-ink-500 focus:border-brand-500"
          />
          <p className="mt-1.5 text-right text-body-sm text-ink-500">
            {text.length}/{MAX_FEEDBACK}
          </p>
          <button type="submit" className="btn-subtle mt-2">
            의견 보내기
          </button>
        </form>
      )}
    </section>
  );
}
