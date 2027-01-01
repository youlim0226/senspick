"use client";

import { ThumbsDownIcon, ThumbsUpIcon } from "lucide-react";
import { useState } from "react";
import Chip from "./Chip";

export const MAX_FEEDBACK = 200;

export type FeedbackChoice = "helpful" | "unhelpful";

/** "아쉬워요"를 골랐을 때 중복 선택할 수 있는 이유 칩 */
export const FEEDBACK_REASONS = [
  { id: "taste", label: "취향이 뻔해요" },
  { id: "compare", label: "비교 포인트가 애매해요" },
  { id: "budget", label: "예산이 안 맞아요" },
] as const;
export type FeedbackReason = (typeof FEEDBACK_REASONS)[number]["id"];

const PLACEHOLDER = "더 알려주실 게 있다면 적어주세요 (선택)";

/**
 * "이 추천이 선물 고르는 데 도움이 됐나요?" 피드백.
 * 도움됐어요/아쉬워요 중 하나를 고르면 아래에 의견 입력창(0/200자)과 보내기 버튼이 펼쳐진다.
 * 의견은 비워 둔 채로도 보낼 수 있다.
 */
export default function RecommendFeedback({
  onSubmit,
  defaultChoice = null,
  defaultText = "",
  defaultReasons = [],
  defaultSent = false,
}: {
  onSubmit?: (choice: FeedbackChoice, text: string, reasons: FeedbackReason[]) => void;
  /** 스토리·테스트에서 상태를 미리 정할 때만 쓴다 */
  defaultChoice?: FeedbackChoice | null;
  defaultText?: string;
  defaultReasons?: FeedbackReason[];
  defaultSent?: boolean;
}) {
  const [choice, setChoice] = useState<FeedbackChoice | null>(defaultChoice);
  const [text, setText] = useState(defaultText);
  const [reasons, setReasons] = useState<FeedbackReason[]>(defaultReasons);
  const [sent, setSent] = useState(defaultSent);

  const toggleReason = (id: FeedbackReason) =>
    setReasons((prev) => (prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]));

  if (sent) {
    return (
      <section className="rounded-(--ds-radius-large) bg-neutral-secondary px-5 py-5 text-center" aria-live="polite">
        <p className="text-body-medium font-bold">의견 고마워요</p>
        <p className="mt-1 text-body-small text-neutral-tertiary">더 센스 있는 추천에 반영할게요.</p>
      </section>
    );
  }

  
  return (
    <section className="rounded-(--ds-radius-large) bg-neutral-secondary px-5 py-5">
      <p className="text-body-medium font-bold">이 추천이 선물 고르는 데 도움이 됐나요?</p>
      {/* 처음엔 회색 라인 버튼, 선택하면 brand로. 두 상태의 크기·간격이 같아 내용이 움직이지 않는다 */}
      <div className="mt-3 flex gap-2">
        {([
          { id: "helpful", label: "도움됐어요", Icon: ThumbsUpIcon },
          { id: "unhelpful", label: "아쉬워요", Icon: ThumbsDownIcon },
        ] as const).map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={choice === id}
            className="btn-toggle flex-1 !text-label-small !font-medium"
            data-active={choice === id}
            onClick={() => {
              setChoice(id);
              if (id === "helpful") setReasons([]);
            }}
          >
            <Icon className="size-4" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      {choice && (
        <form
          className="mt-4 animate-fadeIn"
          onSubmit={(e) => {
            e.preventDefault();
            if (!choice) return;
            onSubmit?.(choice, text.trim(), choice === "unhelpful" ? reasons : []);
            setSent(true);
          }}
        >
          {choice === "unhelpful" && (
            <div className="mb-3 flex gap-2 overflow-x-auto no-scrollbar" role="group" aria-label="아쉬운 이유 (여러 개 선택 가능)">
              {FEEDBACK_REASONS.map((r) => (
                <Chip key={r.id} label={r.label} active={reasons.includes(r.id)} tone="secondary" size="sm" onClick={() => toggleReason(r.id)} />
              ))}
            </div>
          )}
          <textarea
            value={text}
            maxLength={MAX_FEEDBACK}
            onChange={(e) => setText(e.target.value)}
            placeholder={PLACEHOLDER}
            rows={3}
            aria-label="추천에 대한 의견"
            className="block w-full resize-none rounded-(--ds-radius-medium) border border-neutral-primary bg-fg-neutral-primary px-4 py-3 text-body-medium outline-none transition placeholder:text-neutral-tertiary focus:border-brand-primary"
          />
          <p className="mt-1.5 text-right text-body-small text-neutral-tertiary">
            {text.length}/{MAX_FEEDBACK}
          </p>
          <button type="submit" className="btn-outline mt-2">
            의견 보내기
          </button>
        </form>
      )}
    </section>
  );
}
