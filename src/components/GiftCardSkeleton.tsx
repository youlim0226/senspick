/** 추천 결과를 기다리는 동안 GiftCard와 같은 배치로 보여주는 자리표시 카드. */
export default function GiftCardSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex animate-pulse gap-4 rounded-(--ds-card-radius) border border-card-border-default bg-card-fg-default p-4 ${className}`}
    >
      <div className="h-[84px] w-[84px] shrink-0 rounded-(--ds-radius-medium) bg-neutral-secondary" />
      <div className="min-w-0 flex-1 space-y-2.5 pt-0.5">
        <div className="h-6 w-24 rounded-lg bg-neutral-secondary" />
        <div className="h-5 w-3/4 rounded-lg bg-neutral-secondary" />
        <div className="h-4 w-full rounded-lg bg-neutral-secondary" />
      </div>
    </div>
  );
}
