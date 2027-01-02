"use client";

import { useEffect, useState } from "react";
import SwapText from "./SwapText";

/** 오래 걸릴 때 문구를 차례로 바꿔 보여준다. 마지막 문구에서 멈추고, 새로 마운트되면 처음부터 다시 시작한다. */
export default function StepLoading({ steps, intervalMs = 2500 }: { steps: string[]; intervalMs?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (i >= steps.length - 1) return;
    const t = setTimeout(() => setI(i + 1), intervalMs);
    return () => clearTimeout(t);
  }, [i, steps.length, intervalMs]);
  return (
    <span aria-live="polite">
      <SwapText text={steps[Math.min(i, steps.length - 1)]} />
    </span>
  );
}
