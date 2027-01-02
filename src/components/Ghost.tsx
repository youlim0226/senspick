// 참고 이미지(01_온보딩)의 피키를 640×580 좌표로 옮겨 그린 몸통: 둥근 돔 + 위로 말린 치마 끝 + 물결 밑단
const BODY =
  "M330 28 C215 28 118 125 114 255 C112 335 95 395 55 450 C28 485 18 500 36 510 C62 522 100 505 150 512 C205 520 225 548 285 546 C340 544 360 518 410 516 C462 514 485 540 540 530 C590 522 618 505 608 485 C598 465 560 440 535 380 C522 345 520 300 518 250 C515 125 445 28 330 28 Z";

/**
 * 피키: 연한 라벤더 블루 유령 캐릭터.
 * motion (값은 DESIGN.md의 Motion 참고)
 * - search: 선물을 찾는 동안 둥둥 떠서 좌우로 두리번거린다
 * - hop: 결과가 나왔을 때 한 번 천천히 폴짝 뛴다
 * - blink: 둥둥 떠서 가끔 눈을 깜빡인다 (mood="open"일 때만)
 * - float: 온보딩 첫 화면에서 제자리에 둥둥 떠 있다
 */
export default function Ghost({
  size = 160,
  mood = "open",
  motion,
  className = "",
}: {
  size?: number;
  mood?: "open" | "happy";
  motion?: "search" | "hop" | "blink" | "float";
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={(size * 580) / 640}
      viewBox="0 0 640 580"
      className={`${motion ? `ghost-${motion} ` : ""}${className}`}
      role="img"
      aria-label="피키"
    >
      <defs>
        <linearGradient id="ghBody" x1="0.18" y1="0.02" x2="0.88" y2="1">
          <stop offset="0" stopColor="#F7F8FF" />
          <stop offset="0.45" stopColor="#D9DFFB" />
          <stop offset="1" stopColor="#8FA1EA" />
        </linearGradient>
        <radialGradient id="ghGlow" cx="0.42" cy="0.2" r="0.5">
          <stop offset="0" stopColor="#fff" stopOpacity="0.7" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={BODY} fill="url(#ghBody)" />
      <path d={BODY} fill="url(#ghGlow)" />
      <ellipse cx="218" cy="138" rx="46" ry="27" transform="rotate(-24 218 138)" fill="#fff" opacity="0.88" />
      <g className="ghost-face">
        <ellipse cx="207" cy="330" rx="34" ry="18" fill="#F4AEC6" opacity="0.92" />
        <ellipse cx="433" cy="330" rx="34" ry="18" fill="#F4AEC6" opacity="0.92" />
        {mood === "open" ? (
          <g className="ghost-eyes">
            <ellipse cx="264" cy="266" rx="21" ry="33" fill="#1B2260" />
            <ellipse cx="377" cy="266" rx="21" ry="33" fill="#1B2260" />
          </g>
        ) : (
          <>
            <path d="M238 278 Q264 238 290 278" stroke="#1B2260" strokeWidth="11" strokeLinecap="round" fill="none" />
            <path d="M351 278 Q377 238 403 278" stroke="#1B2260" strokeWidth="11" strokeLinecap="round" fill="none" />
          </>
        )}
        <path d="M290 322 L350 322 Q352 346 320 346 Q290 346 290 322 Z" fill="#1B2260" stroke="#1B2260" strokeWidth="6" strokeLinejoin="round" />
        <ellipse cx="320" cy="342" rx="12" ry="6" fill="#F18BAE" />
      </g>
    </svg>
  );
}
