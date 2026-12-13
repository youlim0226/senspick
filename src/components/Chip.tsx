"use client";

import type { ReactNode } from "react";

export default function Chip({
  label,
  active = false,
  icon,
  onClick,
}: {
  label: string;
  active?: boolean;
  /** 글자 앞에 붙는 아이콘(선택) */
  icon?: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button type="button" className={`chip ${icon ? "gap-2" : ""}`} data-active={active} onClick={onClick}>
      {icon}
      {label}
    </button>
  );
}
