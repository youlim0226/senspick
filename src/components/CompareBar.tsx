import RollingNumber from "./RollingNumber";

/** 비교 보드에 담을 수 있는 개수 */
export const MIN_COMPARE = 2;
export const MAX_COMPARE = 4;

/** 추천 결과 하단의 비교 보드 요약. 담은 개수가 달라져도 높이가 그대로라 위의 채팅창이 움직이지 않는다. */
export default function CompareBar({ count, onOpen }: { count: number; onOpen: () => void }) {
  const left = MIN_COMPARE - count;
  const hint =
    count === 0
      ? `${MIN_COMPARE}개 이상 담아주세요`
      : left > 0
        ? `${left}개 더 담아주세요`
        : count >= MAX_COMPARE
          ? "모두 담았어요"
          : `${MAX_COMPARE}개까지 담을 수 있어요`;

  return (
    <section
      aria-label="비교 보드"
      className="flex items-center justify-between gap-3 rounded-(--ds-panel-radius) bg-panel-inverse-fg-default p-4 text-panel-inverse-text-default"
    >
      <div className="min-w-0" aria-live="polite">
        <p className="text-label-large font-extrabold">비교 보드 <RollingNumber value={count} />개</p>
        <p className="mt-1 text-body-small text-neutral-inverse-secondary">{hint}</p>
      </div>
      <button type="button" className="btn-primary !w-auto shrink-0 !py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg-neutral-primary" disabled={left > 0} onClick={onOpen}>
        비교하기
      </button>
    </section>
  );
}
