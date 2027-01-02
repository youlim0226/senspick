"use client";

import { useEffect, useState } from "react";

// globals.css의 --motion-leave와 같은 값
const LEAVE_MS = 150;

/** 문구가 바뀔 때 이전 문구가 사라진 뒤 새 문구가 나타난다. text가 null이면 placeholder를 흐린 색으로 보여준다. */
export default function SwapText({
  text,
  placeholder = "",
  enter = "fade",
  className = "",
}: {
  text: string | null;
  placeholder?: string;
  /** fade: 제자리에서 나타난다 · rise: 살짝 떠오르며 나타난다 */
  enter?: "fade" | "rise";
  className?: string;
}) {
  const [shown, setShown] = useState(text);
  const leaving = shown !== text;
  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(() => setShown(text), LEAVE_MS);
    return () => clearTimeout(t);
  }, [leaving, text]);

  return (
    <span
      key={shown ?? ""}
      className={`${leaving ? "text-leave" : `text-enter-${enter}`} ${shown === null ? "text-neutral-tertiary" : ""} ${className}`}
    >
      {shown ?? placeholder}
    </span>
  );
}
