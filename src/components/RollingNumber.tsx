"use client";

import { useState } from "react";

/** 숫자가 바뀌면 굴러가듯 움직인다. 커지면 위로, 작아지면 아래로. */
export default function RollingNumber({ value }: { value: number }) {
  const [now, setNow] = useState<{ value: number; old: number | null }>({ value, old: null });
  if (now.value !== value) setNow({ value, old: now.value });
  const { old } = now;

  return (
    <span
      className="inline-grid overflow-hidden *:[grid-area:1/1]"
      style={{ "--roll": old !== null && value < old ? -1 : 1 } as React.CSSProperties}
    >
      {old !== null && (
        <span key={`old-${old}`} aria-hidden="true" className="roll-out" onAnimationEnd={() => setNow({ value, old: null })}>
          {old}
        </span>
      )}
      <span key={value} className={old !== null ? "roll-in" : undefined}>
        {value}
      </span>
    </span>
  );
}
