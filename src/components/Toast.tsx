/** 화면 위쪽에 잠깐 떴다 사라지는 안내. message가 null이면 숨긴다. */
export default function Toast({ message }: { message: string | null }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed left-1/2 top-5 z-50 w-full max-w-[430px] -translate-x-1/2 px-5"
    >
      {message && (
        <p className="rounded-full bg-ink-900 px-5 py-3 text-center text-body-sm font-bold leading-snug text-white">
          {message}
        </p>
      )}
    </div>
  );
}
