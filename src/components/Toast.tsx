/** 잠깐 떴다 사라지는 안내. 놓일 자리는 부모가 정한다(예: 하단 고정 영역의 채팅창 위). message가 null이면 숨긴다. */
export default function Toast({ message }: { message: string | null }) {
  return (
    <div role="status" aria-live="polite" className="pointer-events-none">
      {message && (
        <p className="mb-3 animate-fadeIn rounded-full bg-fg-neutral-inverse px-5 py-3 text-center text-body-small font-bold leading-snug text-neutral-inverse">
          {message}
        </p>
      )}
    </div>
  );
}
